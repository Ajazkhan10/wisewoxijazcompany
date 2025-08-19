import {Rule} from 'sanity'

export default {
  title: 'Table',
  name: 'table',
  type: 'object',
  fields: [
    {
      title: 'Table Identification',
      name: 'tableIdentification',
      type: 'string',
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      title: 'Table Headers',
      name: 'tableHeaders',
      type: 'array',
      of: [
        {
          type: 'string',
          title: 'title',
          name: 'ttile',
          validation: (Rule: Rule) => Rule.required(),
        },
      ],
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      title: 'Table Body',
      name: 'tableBody',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'row',
          title: 'Row',
          validation: (Rule: Rule) => Rule.required(),
          fields: [
            {
              type: 'string',
              title: 'Row Title',
              name: 'rowTtile',
              validation: (Rule: Rule) => Rule.required(),
            },
            {
              type: 'array',
              title: 'Columns',
              name: 'columns',
              validation: (Rule: Rule) => Rule.required(),
              of: [
                {
                  type: 'object',
                  title: 'column',
                  name: 'column',
                  validation: (Rule: Rule) => Rule.required(),
                  fields: [
                    {
                      type: 'string',
                      title: 'Select Type',
                      name: 'selectType',
                      options: {
                        list: [
                          {title: 'String', value: 'string'},
                          {title: 'RichText', value: 'richText'},
                        ],
                      },
                      validation: (Rule: Rule) => Rule.required(),
                    },
                    {
                      title: 'Title',
                      name: 'title',
                      type: 'string',
                      validation: (Rule: Rule) =>
                        Rule.custom((title: string, {parent}: any) => {
                          if (!title && parent.selectType === 'string') {
                            return 'Title is required'
                          }
                          return true
                        }),
                      hidden: ({parent}: any) =>
                        !parent?.selectType || parent?.selectType === 'richText',
                    },
                    {
                      title: 'Richtext',
                      name: 'richText',
                      type: 'bodyPortableText',
                      validation: (Rule: Rule) =>
                        Rule.custom((richText: any, {parent}: any) => {
                          if (!richText && parent.selectType === 'richText') {
                            return 'Richtext is required'
                          }
                          return true
                        }),
                      hidden: ({parent}: any) =>
                        !parent?.selectType || parent?.selectType === 'string',
                    },
                  ],
                  preview: {
                    select: {
                      title: 'title',
                      selectType: 'selectType',
                    },
                    prepare({title, selectType}: any) {
                      return {
                        title: title ? title.toUpperCase() : selectType.toUpperCase(),
                      }
                    },
                  },
                },
              ],
            },
          ],
          preview: {
            select: {
              label: 'rowTtile',
            },
            prepare({label = 'No Label'}) {
              return {
                title: label,
              }
            },
          },
        },
      ],
      validation: (Rule: Rule) => Rule.required(),
    },
  ],
  preview: {
    select: {
      label: 'tableIdentification',
    },
    prepare({label = 'No Label'}) {
      return {
        title: label,
      }
    },
  },
}
