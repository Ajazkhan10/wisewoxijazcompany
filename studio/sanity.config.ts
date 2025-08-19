import {defineConfig} from 'sanity'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {deskTool} from 'sanity/desk'
const singletonTypes = new Set(['redirect'])
import MyLogo from './src/logo'
import myStructure from './deskStructure'

export default defineConfig({
  name: 'default',
  title: 'WiseWox Studio',
  icon: MyLogo,
  projectId: 'twwie038',
  dataset: 'production',

  plugins: [
    deskTool({
      structure: myStructure,
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({schemaType}) => !singletonTypes.has(schemaType)),
  },
})

