import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { structure } from './structure';
import { schema as schemaTypes } from './schemaTypes/index';

export default defineConfig({
  name: 'default',
  title: 'Portfolio Content',

  projectId: '9z8dcsq1',
  dataset: 'production',

  plugins: [
    structureTool({ structure }),
    visionTool(),
  ],

  schema: schemaTypes,
},
)
