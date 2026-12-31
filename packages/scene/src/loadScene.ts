import { Group, Mesh } from 'three';
import { DRACOLoader, GLTF, GLTFLoader } from 'three-stdlib';

import { IScene } from './Abstractions/IScene.js';
import { buildScene, ObjectMap } from './buildScene.js';

// Taken from react-three-fiber
// Collects nodes and materials from a THREE.Object3D
export function buildGraph(object: Group) {
  const data: ObjectMap = { nodes: {}, materials: {} };
  if (object) {
    object.traverse((obj) => {
      if (obj.name) data.nodes[obj.name] = obj;
      if (obj instanceof Mesh) {
        for (const material of Array.isArray(obj.material) ? obj.material : [obj.material]) {
          data.materials[material.name] ??= material;
        }
      }
    });
  }
  return data;
}

type ThreeSceneReturn = {
  scene: IScene;
  gltf: GLTF & ObjectMap;
};

/**
 * Loads a gltf, and corresponding IScene from a url
 * @param url
 * @param onProgress invoked on progress of loading the gltf
 * @returns
 */
export const loadGltfAndBuildScene = (
  url: string,
  onProgress?: (progress: number) => void,
): Promise<ThreeSceneReturn> => {
  const loader = new GLTFLoader();

  // Optional: Provide a DRACOLoader instance to decode compressed mesh data
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.4.3/');
  loader.setDRACOLoader(dracoLoader);

  // Load a glTF resource

  // eslint-disable-next-line promise/avoid-new
  const result = new Promise<ThreeSceneReturn>((resolve, reject) => {
    loader.load(
      // resource URL
      url,
      // called when the resource is loaded
      function (gltf) {
        Object.assign(gltf, buildGraph(gltf.scene));
        const asObjectMap = gltf as GLTF & ObjectMap;

        const scene = buildScene({
          gltf: asObjectMap,
          setOnClickListeners: undefined,
          setActiveAnimations: undefined,
        });

        resolve({
          scene,
          gltf: asObjectMap,
        });
      },
      // called while loading is progressing
      function (xhr) {
        const progress = (xhr.loaded / xhr.total) * 100;
        if (onProgress) onProgress(progress);
      },
      // called when loading has errors
      function (error) {
        reject(error);
      },
    );
  });

  return result;
};
