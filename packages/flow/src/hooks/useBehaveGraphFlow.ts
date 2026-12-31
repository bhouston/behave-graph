import { GraphJSON, NodeSpecJSON } from '@behave-graph/core';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useEdgesState, useNodesState } from 'reactflow';

import { behaveToFlow } from '../transformers/behaveToFlow.js';
import { flowToBehave } from '../transformers/flowToBehave.js';
import { autoLayout } from '../util/autoLayout.js';
import { hasPositionMetaData } from '../util/hasPositionMetaData.js';
import { useCustomNodeTypes } from './useCustomNodeTypes.js';

export const fetchBehaviorGraphJson = async (url: string) =>
  // eslint-disable-next-line unicorn/no-await-expression-member
  (await (await fetch(url)).json()) as GraphJSON;

/**
 * Hook that returns the nodes and edges for react-flow, and the graphJson for the behave-graph.
 * If nodes or edges are changes, the graph json is updated automatically.
 * The graph json can be set manually, in which case the nodes and edges are updated to match the graph json.
 * @param param0
 * @returns
 */
export const useBehaveGraphFlow = ({
  initialGraphJson,
  specJson,
}: {
  initialGraphJson: GraphJSON;
  specJson: NodeSpecJSON[] | undefined;
}) => {
  const [loadedGraph, setStoredGraphJson] = useState<GraphJSON | undefined>();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const setGraphJson = useCallback(
    (graphJson: GraphJSON) => {
      if (!graphJson) return;

      const [nodes, edges] = behaveToFlow(graphJson);

      if (!hasPositionMetaData(graphJson)) {
        autoLayout(nodes, edges);
      }

      setNodes(nodes);
      setEdges(edges);
      setStoredGraphJson(graphJson);
    },
    [setEdges, setNodes],
  );

  useEffect(() => {
    if (!initialGraphJson) return;
    // Synchronize the React Flow stores when the caller replaces the graph.
    // oxlint-disable-next-line react/set-state-in-effect
    setGraphJson(initialGraphJson);
  }, [initialGraphJson, setGraphJson]);

  const graphJson = useMemo(
    () => (specJson ? flowToBehave(nodes, edges, specJson) : loadedGraph),
    [nodes, edges, specJson, loadedGraph],
  );

  const nodeTypes = useCustomNodeTypes({
    specJson,
  });

  return {
    nodes,
    edges,
    onEdgesChange,
    onNodesChange,
    setGraphJson,
    graphJson,
    nodeTypes,
  };
};
