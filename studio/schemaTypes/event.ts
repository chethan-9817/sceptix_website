import {defineArrayMember, defineField, defineType} from 'sanity'
import {todayInIndia} from '../eventDate'

const eventTypes = ['Workshop', 'Hackathon', 'Talk', 'Competition', 'Meetup', 'Other']

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: rule => rule.required().regex(/\S/, {name: 'non-blank text'}),
    }),
    defineField({
      name: 'eventDate',
      title: 'Event Date',
      description: 'Use the event’s calendar date in India.',
      type: 'date',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: rule => rule.required().regex(/\S/, {name: 'non-blank text'}),
    }),
    defineField({
      name: 'images',
      title: 'Images',
      description: 'The first image is the poster. Add more images for the gallery.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          validation: rule => rule.required().assetRequired(),
        }),
      ],
      validation: rule => rule.required().min(1),
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      description: 'Use Online if there is no physical venue.',
      type: 'string',
      validation: rule => rule.required().regex(/\S/, {name: 'non-blank text'}),
    }),
    defineField({
      name: 'eventType',
      title: 'Event Type',
      type: 'string',
      options: {list: eventTypes},
      validation: rule => rule.required().custom(value =>
        !value || eventTypes.includes(value) || 'Choose an event type from the list.',
      ),
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'registrationLink',
      title: 'Registration Link',
      description: 'Optional external sign-up page for an Upcoming Event.',
      hidden: ({document}) =>
        typeof document?.eventDate !== 'string' || document.eventDate <= todayInIndia(),
      type: 'url',
      validation: rule => rule.uri({scheme: ['https', 'http']}),
    }),
  ],
  orderings: [
    {title: 'Newest first', name: 'newest', by: [{field: 'eventDate', direction: 'desc'}]},
  ],
  preview: {select: {title: 'name', subtitle: 'eventDate', media: 'images.0'}},
})
