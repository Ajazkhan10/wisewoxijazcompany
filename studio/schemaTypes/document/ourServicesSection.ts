import {Rule} from 'sanity'

export default {
  title: 'Our Services Section',
  name: 'ourServicesSection',
  type: 'document',
  fields: [
    {
      title: 'Identifier',
      name: 'identifier',
      type: 'string',
    },
    {
      title: 'Title',
      name: 'title',
      type: 'string',
      validation: (Rule: Rule) => Rule.required(),
    },

    {title: 'Heading', name: 'heading', type: 'string'},
    {
      title: 'Text',
      name: 'text',
      type: 'text',
    },
    {
      title: 'Cards',
      name: 'cards',
      type: 'array',
      of: [
        {
          title: 'Card',
          name: 'card',
          type: 'object',
          fields: [
            {
              title: 'Title',
              name: 'title',
              type: 'string',
            },
            {
              title: 'Description',
              name: 'description',
              type: 'text',
            },
          ],
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'identifier',
    },
  },
}
