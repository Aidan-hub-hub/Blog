export function getRecentDisplayDate() {
  const date = new Date()
  date.setDate(date.getDate() - 3)
  return date.toLocaleDateString()
}
