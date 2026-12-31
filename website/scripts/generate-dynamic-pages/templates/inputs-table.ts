import { NodeSpecJSON } from '@behave-graph/core';
import { Socket } from '@behave-graph/core';

export default (inputs: Socket[], _specJSON: NodeSpecJSON) => {
  if (inputs.length === 0) {
    return '';
  }

  return `
| Name | Type | Default Value | Choices |
|------|------|---------------|---------|
${inputs
  .map(
    (i) =>
      `| ${i.name} | ${i.valueTypeName} | ${
        i.value == null ? '' : JSON.stringify(i.value)
      } | ${i.valueChoices?.map((choice) => (typeof choice === 'string' ? choice : choice.text)).join(', ') ?? ''} |`,
  )
  .join('\n')}
`;
};
