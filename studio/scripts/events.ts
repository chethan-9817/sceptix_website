import {todayInIndia} from '../eventDate.ts'

export function sampleEvents(now = new Date()) {
  const today = todayInIndia(now)
  function dateIn(days: number) {
    const date = new Date(today)
    date.setUTCDate(date.getUTCDate() + days)
    return date.toISOString().slice(0, 10)
  }

  return [
    {
      _id: 'event.sample-foss-workshop',
      _type: 'event',
      name: 'Sample FOSS Workshop',
      eventDate: dateIn(-30),
      description: 'A practice session on finding an open source project and making a first contribution.',
      venue: 'Online',
      eventType: 'Workshop',
      featured: true,
    },
    {
      _id: 'event.sample-web-meetup',
      _type: 'event',
      name: 'Sample Web Meetup',
      eventDate: dateIn(30),
      description: 'A club meetup to share demos and pair on small web projects.',
      venue: 'Online',
      eventType: 'Meetup',
      featured: false,
    },
  ]
}
