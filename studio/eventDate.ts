// Swedish short dates use the same YYYY-MM-DD format as Sanity date fields.
const indiaDate = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Kolkata'})

export function todayInIndia(now = new Date()) {
  return indiaDate.format(now)
}
