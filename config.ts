import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const DetailedServices: Block = {
  slug: 'detailedservices',
  interfaceName: 'DetailedServicesBlock',
  labels: {
    singular: 'Detailed Services',
    plural: 'Detailed Services Sections',
  },
  fields: [
    {
      name: 'services',
      type: 'array',
      minRows: 1,
      label: 'Service Sections',
      fields: [
        {
          name: 'topLabel',
          type: 'text',
          label: 'Top Label',
        },
        {
          name: 'title',
          type: 'text',
          label: 'Section Title',
        },
        {
          name: 'items',
          type: 'array',
          label: 'Service Items',
          fields: [
            {
              name: 'label',
              type: 'text',
              label: 'Label',
            },
            {
              name: 'link',
              type: 'text',
              label: 'Link',
              defaultValue: '#',
            },
          ],
        },
        {
          name: 'content',
          type: 'richText',
          label: 'content Text',
          required: false,
          editor: lexicalEditor({
            features: ({ rootFeatures }) => [
              ...rootFeatures,
              HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
              FixedToolbarFeature(),
              InlineToolbarFeature(),
            ],
          }),
        },
        {
          name: 'buttonText',
          type: 'text',
          label: 'Button Text',
        },
        {
          name: 'buttonLink',
          type: 'text',
          label: 'Button Link',
          defaultValue: '#',
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Side Image',
          relationTo: 'media',
        },
      ],
    },
  ],
}
