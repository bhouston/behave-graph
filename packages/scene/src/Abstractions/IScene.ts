import { Choices } from '@behave-graph/core';

export interface IScene {
  getProperty(jsonPath: string, valueTypeName: string): unknown;
  setProperty(jsonPath: string, valueTypeName: string, value: unknown): void;
  addOnClickedListener(jsonPath: string, callback: (jsonPath: string) => void): void;
  removeOnClickedListener(jsonPath: string, callback: (jsonPath: string) => void): void;
  getRaycastableProperties: () => Choices;
  getProperties: () => Choices;
  addOnSceneChangedListener(listener: () => void): void;
  removeOnSceneChangedListener(listener: () => void): void;
}
