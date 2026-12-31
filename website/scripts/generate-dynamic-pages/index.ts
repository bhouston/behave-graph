import { join } from 'node:path';
import { registerCoreProfile } from '@behave-graph/core';
import { registerSceneProfile, getSceneValuesMap } from '@behave-graph/scene';
import generatePagesFromExamples from './generate-pages-from-examples.js';
import generatePagesFromRegistry from './generate-pages-from-registry.js';

const empty = { values: {}, nodes: {}, dependencies: {} };
const core = registerCoreProfile(empty);
generatePagesFromRegistry(core, join(__dirname, '../../docs/profiles/Core'));
generatePagesFromRegistry(
  { ...registerSceneProfile(empty), values: getSceneValuesMap() },
  join(__dirname, '../../docs/profiles/Scene'),
  registerSceneProfile(core),
);
generatePagesFromExamples(join(__dirname, '../../../graphs'), join(__dirname, '../../docs/examples'));
