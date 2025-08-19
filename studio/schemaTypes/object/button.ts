import {Rule} from 'sanity'

export default {
  title: 'Button',
  name: 'button',
  type: 'object',
  fields: [
    {
      title: 'Label',
      name: 'label',
      type: 'string',
    },
    {
      title: 'Variant',
      name: 'variant',
      type: 'string',
      options: {
        list: [
          {title: 'Primary', value: 'primary'},
          {title: 'Secondary', value: 'secondary'},
          {title: 'Tertiary', value: 'tertiary'},
          {title: 'Quaternary Link', value: 'quaternary'},
        ],
      },
    },
    {
      title: 'External Link',
      name: 'externalLink',
      type: 'boolean',
      initialValue: false,
      hidden: ({parent}: {parent?: any}) => !parent?.action || parent?.action === 'form',
    },
    {
      title: 'Link to Contact',
      name: 'linktoContact',
      type: 'boolean',
      initialValue: false,
      hidden: ({parent}: {parent?: any}) => !parent?.action || parent?.action === 'form',
    },
    {
      title: 'Action',
      name: 'action',
      type: 'string',
      options: {
        list: ['link', 'form', 'id'],
      },
    },
    {
      title: 'Link',
      name: 'slug',
      type: 'slug',
      options: {
        isUnique: () => true,
      },
      validation: (Rule: Rule) =>
        Rule.custom((slug, {parent}: {parent?: any}) => {
          if (!slug && parent.action === 'link') {
            return 'slug is required'
          }
          return true
        }),
      hidden: ({parent}: {parent?: any}) =>
        !parent?.action || parent?.action === 'form' || parent?.action === 'id',
    },
    {
      title: 'Form',
      name: 'form',
      type: 'string',
      options: {
        list: ['Contact Us'],
      },
      validation: (Rule: Rule) =>
        Rule.custom((form, {parent}: {parent?: any}) => {
          if (!form && parent.action === 'form') {
            return 'slug type is required'
          }
          return true
        }),
      hidden: ({parent}: {parent?: any}) =>
        !parent?.action || parent?.action === 'link' || parent?.action === 'id',
    },

    {
      title: 'Section Id',
      name: 'sectionId',
      type: 'string',
      validation: (Rule: Rule) =>
        Rule.custom((form, {parent}: {parent?: any}) => {
          if (!form && parent.action === 'id') {
            return 'Section Id is required'
          }
          return true
        }),
      hidden: ({parent}: {parent?: {action?: string}}) =>
        !parent?.action || parent?.action === 'link' || parent?.action === 'form',
    },
  ],
  preview: {
    select: {
      label: 'label',
      slug: 'slug',
    },
    prepare({label = 'No Label', slug}: {label?: string; slug?: {current?: string}}) {
      return {
        title: label,
        slug: slug?.current ? `/${slug.current}/` : 'No Slug',
      }
    },
  },
}
