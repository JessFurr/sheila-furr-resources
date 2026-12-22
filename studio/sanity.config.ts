import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {post} from './schemaTypes/post'

export default defineConfig({
  name: 'default',
  title: 'The Counselogue',
  projectId: 'qq2kwtv4',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('The Counselogue')
          .items([S.documentTypeListItem('post').title('Blog posts')]),
    }),
  ],
  schema: {types: [post]},
})
