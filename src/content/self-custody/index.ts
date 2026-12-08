import type { Guide } from "../guides"
import { modelPrijetnjiPrijeAlataGuide } from "./01-model-prijetnji-prije-alata"
import { hardverskiNovcaniciEkonomijaSigurnostiGuide } from "./02-hardverski-novcanici-ekonomija-sigurnosti"
import { bip39IliBitcoinCoreWalletDatotekaGuide } from "./03-bip39-ili-bitcoin-core-wallet-datoteka"
import { vlastitiBitcoinCoreNodeProvjeraGuide } from "./04-vlastiti-bitcoin-core-node-provjera"

export const selfCustodySeriesGuides: Guide[] = [
  modelPrijetnjiPrijeAlataGuide,
  hardverskiNovcaniciEkonomijaSigurnostiGuide,
  bip39IliBitcoinCoreWalletDatotekaGuide,
  vlastitiBitcoinCoreNodeProvjeraGuide,
]
