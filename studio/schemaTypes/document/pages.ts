import {Rule} from 'sanity'

export default {
  title: 'Pages',
  name: 'pages',
  type: 'document',
  groups: [
    {name: 'general', title: 'General',default: true},
    {name: 'meta', title: 'Meta'},
  ],
  fields: [
    {
      title: 'Index Status',
      name: 'indexed',
      type: 'string',
      description: 'An option for sitemap.xml and robots.txt',
      options: {
        list: [
          {title: 'Index', value: 'index'},
          {title: 'No Index & Allowed', value: 'noIndex&Allowed'},
          {title: 'No Index & Disallowed', value: 'noIndex&Disallowed'},
        ],
      },
      initialValue: 'index',
      group: 'meta',
    },
    {
      title: 'SEO Title',
      name: 'seoTitle',
      type: 'string',
      description: 'The title used for SEO purposes.',
      group: 'general',
    },
    {
      title: 'Meta Description',
      name: 'metaDescription',
      type: 'text',
      description: 'A brief description used for SEO purposes.',
      group: 'general',
    },
    {
      title: 'Slug',
      description: 'Exclude leading and trailing backslashes',
      name: 'slug',
      type: 'slug',
      validation: (Rule: Rule) => Rule.required(),
      options: {
        source: 'title',
      },
      group: 'general',
    },
    {
      title: 'Title',
      name: 'title',
      type: 'string',
      validation: (Rule: Rule) => Rule.required(),
      group: 'general',
    },
    {
      title: 'Page Builder',
      name: 'pageBuilder',
      type: 'array',
      group: 'general',
      description: 'All the section to Render on this Page',
      of: [
        {
          title: 'Hero Section',
          name: 'heroSection',
          type: 'reference',
          validation: (Rule: Rule) => Rule.required(),
          options: {
            disableNew: true,
          },
          to: [{type: 'heroSection'}],
        },
        {
          title: 'About Us Section',
          name: 'aboutUsSection',
          type: 'reference',
          validation: (Rule: Rule) => Rule.required(),
          options: {
            disableNew: true,
          },
          to: [{type: 'aboutUsSection'}],
        },
        {
          title: 'Our Services Section',
          name: 'ourServicesSection',
          type: 'reference',
          validation: (Rule: Rule) => Rule.required(),
          options: {
            disableNew: true,
          },
          to: [{type: 'ourServicesSection'}],
        },
        {
          title: 'Blogs Feature Section',
          name: 'blogsFeatureSection',
          type: 'reference',
          validation: (Rule: Rule) => Rule.required(),
          options: {
            disableNew: true,
          },
          to: [{type: 'blogsFeatureSection'}],
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({title = 'No title'}) {
      return {
        title,
      }
    },
  },
}
