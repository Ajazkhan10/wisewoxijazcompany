import {Rule} from 'sanity'

export default {
  title: 'Blogs Feature Section',
  name: 'blogsFeatureSection',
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
      title: 'Button',
      name: 'button',
      type: 'button',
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
              title: 'Category',
              name: 'category',
              type: 'string',
            },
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
            {
              title: 'Image',
              name: 'image',
              type: 'customImage',
            },
            {
              title: 'Slug',
              name: 'slug',
              type: 'slug',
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
