import { Rule } from "sanity"

export default {
  title: 'Faqs Question',
  name: 'faqsQuestion',
  type: 'object',
  fields: [
    {
      title: 'Question',
      name: 'question',
      type: 'string',
      validation: (Rule:Rule) => Rule.required(),
    },
    {
      title: 'Answer',
      name: 'answer',
      type: 'bodyPortableText',
      validation: (Rule:Rule) => Rule.required(),
    },
  ],
  preview: {
    select: {
      questionText: 'question',
    },
    prepare({questionText = 'No title'}) {
      return {
        title: questionText,
      }
    },
  },
}
