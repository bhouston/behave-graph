import {
  GraphInstance,
  GraphJSON,
  readGraphFromJSON,
  validateGraphAcyclic,
  validateGraphLinks,
  registerCoreProfile,
} from '@behave-graph/core';
import hierarchyJson from '../../../graphs/scene/actions/Hierarchy.json';
import spinningSuzanneJson from '../../../graphs/scene/actions/SpinningSuzanne.json';
import flashSuzanneJson from '../../../graphs/scene/actions/FlashSuzanne.json';
import colorJson from '../../../graphs/scene/logic/Color.json';
import eulerJson from '../../../graphs/scene/logic/Euler.json';
import quaternionJson from '../../../graphs/scene/logic/Quaternion.json';
import vector2Json from '../../../graphs/scene/logic/Vector2.json';
import vector3Json from '../../../graphs/scene/logic/Vector3.json';
import vector4Json from '../../../graphs/scene/logic/Vector4.json';
import { registerSceneProfile } from './registerSceneProfile.js';

const registry = registerSceneProfile(registerCoreProfile({ values: {}, nodes: {}, dependencies: {} }));

const exampleMap: { [key: string]: unknown } = {
  flashSuzanneJson,
  spinningSuzanneJson,
  hierarchyJson,
  vector2Json,
  vector3Json,
  vector4Json,
  quaternionJson,
  colorJson,
  eulerJson,
};

for (const key in exampleMap) {
  describe(key, () => {
    const exampleJson = exampleMap[key] as GraphJSON;

    let parsedGraphJson: GraphInstance | undefined;
    test('parse json to graph', () => {
      expect(() => {
        parsedGraphJson = readGraphFromJSON({
          graphJson: exampleJson,
          registry,
        });
      }).not.toThrow();
      // await fs.writeFile('./examples/test.json', JSON.stringify(writeGraphToJSON(graph), null, ' '), { encoding: 'utf-8' });
      if (parsedGraphJson !== undefined) {
        expect(validateGraphLinks(parsedGraphJson.nodes)).toHaveLength(0);
        expect(validateGraphAcyclic(parsedGraphJson.nodes)).toHaveLength(0);
      } else {
        expect(parsedGraphJson).toBeDefined();
      }
    });
  });
}
