import { NodeSpecJSON } from '@behave-graph/core';
import React from 'react';
import { useMemo } from 'react';
import { NodeTypes } from 'reactflow';

import { Node } from '../components/Node.js';

const getCustomNodeTypes = (allSpecs: NodeSpecJSON[]) => {
  return allSpecs.reduce((nodes: NodeTypes, node) => {
    nodes[node.type] = (props) => <Node spec={node} allSpecs={allSpecs} {...props} />;
    return nodes;
  }, {});
};

export const useCustomNodeTypes = ({ specJson }: { specJson: NodeSpecJSON[] | undefined }) => {
  return useMemo(() => specJson && getCustomNodeTypes(specJson), [specJson]);
};
