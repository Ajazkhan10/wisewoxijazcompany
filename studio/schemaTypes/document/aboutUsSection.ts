import {Rule} from 'sanity'

export default {
  title: 'About Us Section',
  name: 'aboutUsSection',
  type: 'document',
  fields: [
    {
      title: 'Identifier',
      name: 'identifier',
      type: 'string',
    },
    {
      title: 'About Us Image',
      name: 'aboutUsImage',
      type: 'image',
      validation: (Rule: Rule) => Rule.required(),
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
      title: 'Button',
      name: 'button',
      type: 'button',
    },
  ],
  preview: {
    select: {
      title: 'identifier',
    },
  },
}
