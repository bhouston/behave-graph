import { INode } from '../../Nodes/NodeInstance.js';
import { GraphNodes } from '../Graph.js';

export function validateGraphAcyclic(nodes: GraphNodes): string[] {
  // Remove nodes whose upstream dependencies have all been visited.
  // Keep this state local so validation never overwrites user metadata.
  const remaining = new Set<INode>(Object.values(nodes));
  let previousSize: number;
  do {
    previousSize = remaining.size;
    for (const node of remaining) {
      const blocked = node.inputs.some((input) => input.links.some((link) => remaining.has(nodes[link.nodeId])));
      if (!blocked) remaining.delete(node);
    }
  } while (remaining.size < previousSize);

  return Array.from(
    remaining,
    (node) => `node ${node.description.typeName} is part of a cycle, not a directed acyclic graph`,
  );
}
