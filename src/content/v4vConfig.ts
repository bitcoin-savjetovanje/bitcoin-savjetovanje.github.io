export const DEFAULT_BITCOIN_CHECKOUT_URL =
  "https://checkout.opennode.com/p/5d3032e8-dc66-4e0f-9fbe-e523ea62dc05"

export type V4VConfig = {
  readonly bitcoinCheckoutUrl: string
  readonly lightningAddress: string
  readonly bolt12Offer: string
  readonly btcPayUrl: string
  readonly pgpFingerprint: string
}

function readEnvValue(raw: unknown): string {
  return typeof raw === "string" ? raw.trim() : ""
}

function sanitizeHttpUrl(raw: string): string {
  if (!raw) {
    return ""
  }

  try {
    const parsed = new URL(raw)
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString()
    }
  } catch {
    return ""
  }

  return ""
}

const env = import.meta.env

export const v4vConfig: V4VConfig = {
  bitcoinCheckoutUrl:
    sanitizeHttpUrl(readEnvValue(env?.VITE_V4V_BITCOIN_CHECKOUT_URL)) ||
    DEFAULT_BITCOIN_CHECKOUT_URL,
  lightningAddress: readEnvValue(env?.VITE_V4V_LIGHTNING_ADDRESS),
  bolt12Offer: readEnvValue(env?.VITE_V4V_BOLT12_OFFER),
  btcPayUrl: sanitizeHttpUrl(readEnvValue(env?.VITE_V4V_BTCPAY_URL)),
  pgpFingerprint: readEnvValue(env?.VITE_V4V_PGP_FINGERPRINT),
}

export function hasDirectV4VChannel(config: V4VConfig = v4vConfig): boolean {
  return Boolean(
    config.bitcoinCheckoutUrl ||
      config.lightningAddress ||
      config.bolt12Offer ||
      config.btcPayUrl
  )
}
