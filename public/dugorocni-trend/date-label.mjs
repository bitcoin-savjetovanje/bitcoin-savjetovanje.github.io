// Chart data uses ISO calendar dates in UTC.
export function dateLabel(isoDate) {
  const [year, month, day] = isoDate.split("-")
  return `${day}.${month}.${year}.`
}
