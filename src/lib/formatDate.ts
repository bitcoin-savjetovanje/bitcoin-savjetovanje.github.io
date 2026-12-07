const dateOptions = {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
} as const

const dates = {
  UTC: new Intl.DateTimeFormat("hr-HR", { ...dateOptions, timeZone: "UTC" }),
  "Europe/Zagreb": new Intl.DateTimeFormat("hr-HR", {
    ...dateOptions,
    timeZone: "Europe/Zagreb",
  }),
}

const zagrebTime = (withSeconds: boolean) =>
  new Intl.DateTimeFormat("hr-HR", {
    timeZone: "Europe/Zagreb",
    hour: "2-digit",
    minute: "2-digit",
    ...(withSeconds ? { second: "2-digit" } : {}),
  })

const hoursMinutes = zagrebTime(false)
const hoursMinutesSeconds = zagrebTime(true)

export function formatDate(
  value: Date | string | null | undefined,
  timeZone: keyof typeof dates = "UTC"
) {
  if (!value) return null
  const date = value instanceof Date ? value : new Date(value)
  if (!Number.isFinite(date.getTime())) return null
  return dates[timeZone].format(date).replace(/\s/g, "")
}

export function formatDateTime(value: string | null | undefined, withSeconds = false) {
  const day = formatDate(value, "Europe/Zagreb")
  if (!value || !day) return null
  const clock = withSeconds ? hoursMinutesSeconds : hoursMinutes
  return `${day} ${clock.format(new Date(value))}`
}
