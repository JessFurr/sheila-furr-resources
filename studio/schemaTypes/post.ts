import {defineArrayMember, defineField, defineType} from 'sanity'

export const post = defineType({
  name: 'post',
  title: 'Blog post',
  type: 'document',
  groups: [
    {name: 'write', title: 'Write', default: true},
    {name: 'extras', title: 'Google & extras'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'write',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      description:
        'Click Generate to make it from the title. Do not change it after publishing, or old links will break.',
      type: 'slug',
      group: 'write',
      options: {source: 'title', maxLength: 60},
      validation: (rule) =>
        rule.required().custom((slug) =>
          !slug?.current || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug.current)
            ? true
            : 'Use only lowercase letters, numbers and dashes',
        ),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      description: 'The small label above the title, for example: Parenting',
      type: 'string',
      group: 'write',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Date',
      description: 'Shown under the title. Newest posts come first.',
      type: 'date',
      group: 'write',
      options: {dateFormat: 'MMMM D, YYYY'},
      initialValue: () => new Date().toLocaleDateString('en-CA'),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      description: 'One or two sentences shown on the blog page.',
      type: 'text',
      rows: 3,
      group: 'write',
      validation: (rule) => [
        rule.required(),
        rule.max(200).warning('Shorter summaries look better on the blog page'),
      ],
    }),
    defineField({
      name: 'image',
      title: 'Picture',
      description: 'Square works best. Shown on the blog page.',
      type: 'image',
      group: 'write',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'array',
      group: 'write',
      validation: (rule) => rule.required(),
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal text', value: 'normal'},
            {title: 'Heading', value: 'h2'},
            {title: 'Quote box', value: 'blockquote'},
          ],
          lists: [
            {title: 'Bullets', value: 'bullet'},
            {title: 'Numbers', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'Address',
                    type: 'url',
                    validation: (rule) =>
                      rule
                        .required()
                        .uri({allowRelative: true, scheme: ['https', 'http', 'mailto', 'tel']}),
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          title: 'Picture',
          fields: [
            defineField({
              name: 'alt',
              title: 'Describe the picture',
              description: 'Read aloud to visitors who cannot see it.',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'cardTitle',
      title: 'Shorter title for the blog page',
      description: 'Optional. Only needed when the full title is very long.',
      type: 'string',
      group: 'extras',
    }),
    defineField({
      name: 'seoTitle',
      title: 'Title in Google results',
      description: 'Optional. Uses the post title when empty.',
      type: 'string',
      group: 'extras',
    }),
    defineField({
      name: 'seoDescription',
      title: 'Description in Google results',
      description: 'Optional. Uses the summary when empty.',
      type: 'text',
      rows: 2,
      group: 'extras',
    }),
    defineField({
      name: 'undatedOrder',
      type: 'number',
      hidden: true,
    }),
  ],
  orderings: [
    {title: 'Newest first', name: 'dateDesc', by: [{field: 'publishedAt', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'title', subtitle: 'category', media: 'image'},
  },
})
