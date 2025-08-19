export default {
  title: 'Post body',
  name: 'bodyPortableText',
  type: 'array',
  of: [
    {
      title: 'Block',
      type: 'block',
      styles: [
        {title: 'H1', value: 'h1'},
        {title: 'H2', value: 'h2'},
        {title: 'H3', value: 'h3'},
        {title: 'H4', value: 'h4'},
        {title: 'H5', value: 'h5'},
        {title: 'H6', value: 'h6'},
        {title: 'Normal', value: 'normal'},
        {title: 'Quote', value: 'blockquote'},
      ],
      lists: [
        {title: 'Bullet', value: 'bullet'},
        {title: 'Number', value: 'number'},
      ],
      marks: {
        decorators: [
          {title: 'Strong', value: 'strong'},
          {title: 'Emphasis', value: 'em'},
        ],
        annotations: [
          {
            title: 'URL or Email',
            name: 'link',
            type: 'object',
            fields: [
              {
                title: 'URL',
                name: 'href',
                type: 'url',
                hidden: ({parent}: {parent?: any}) => !!parent?.email,
              },
              {
                title: 'Email Address',
                name: 'email',
                type: 'string',
                hidden: ({parent}: {parent?: any}) => !!parent?.href,
              },
            ],
          },
        ],
      },
    },
    {type: 'iframe'},
    {type: 'image'},
    {type: 'table'},
    {type: 'youtube'},
    {type: 'button'},
  ],
}
