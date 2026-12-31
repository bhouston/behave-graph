import { InputSocketSpecJSON, NodeSpecJSON } from '@behave-graph/core';
import { faCaretRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import cx from 'classnames';
import React from 'react';
import { Connection, Handle, Position, useReactFlow } from 'reactflow';

import { colors, valueTypeColorMap } from '../util/colors.js';
import { isValidConnection } from '../util/isValidConnection.js';
import { AutoSizeInput } from './AutoSizeInput.js';

export type InputSocketProps = {
  connected: boolean;
  value: unknown;
  onChange: (key: string, value: unknown) => void;
  specJSON: NodeSpecJSON[];
} & InputSocketSpecJSON;

const InputFieldForValue = ({
  choices,
  value,
  defaultValue,
  onChange,
  name,
  valueType,
}: Pick<InputSocketProps, 'choices' | 'value' | 'defaultValue' | 'name' | 'onChange' | 'valueType'>) => {
  const showChoices = choices?.length;
  const current = value ?? defaultValue ?? '';
  const inputVal = typeof current === 'string' ? current : JSON.stringify(current);

  if (showChoices)
    return (
      <select
        className="bg-gray-600 disabled:bg-gray-700 py-1 px-2 nodrag"
        value={inputVal}
        onChange={(e) => onChange(name, e.currentTarget.value)}
      >
        <>
          {choices.map((choice) => (
            <option
              key={choice.text}
              value={typeof choice.value === 'string' ? choice.value : JSON.stringify(choice.value)}
            >
              {choice.text}
            </option>
          ))}
        </>
      </select>
    );

  return (
    <>
      {valueType === 'string' && (
        <AutoSizeInput
          type="text"
          className="bg-gray-600 disabled:bg-gray-700 py-1 px-2 nodrag"
          value={inputVal}
          onChange={(e) => onChange(name, e.currentTarget.value)}
        />
      )}
      {valueType === 'number' && (
        <AutoSizeInput
          type="number"
          className=" bg-gray-600 disabled:bg-gray-700 py-1 px-2 nodrag"
          value={inputVal}
          onChange={(e) => onChange(name, e.currentTarget.value)}
        />
      )}
      {valueType === 'float' && (
        <AutoSizeInput
          type="number"
          className=" bg-gray-600 disabled:bg-gray-700 py-1 px-2 nodrag"
          value={inputVal}
          onChange={(e) => onChange(name, e.currentTarget.value)}
        />
      )}
      {valueType === 'integer' && (
        <AutoSizeInput
          type="number"
          className=" bg-gray-600 disabled:bg-gray-700 py-1 px-2 nodrag"
          value={inputVal}
          onChange={(e) => onChange(name, e.currentTarget.value)}
        />
      )}
      {valueType === 'boolean' && (
        <input
          type="checkbox"
          className=" bg-gray-600 disabled:bg-gray-700 py-1 px-2 nodrag"
          value={inputVal}
          onChange={(e) => onChange(name, e.currentTarget.checked)}
        />
      )}
    </>
  );
};

const InputSocket: React.FC<InputSocketProps> = ({ connected, specJSON, ...rest }) => {
  const { name, valueType } = rest;
  const instance = useReactFlow();

  const isFlowSocket = valueType === 'flow';

  let colorName = valueTypeColorMap[valueType];
  if (colorName === undefined) {
    colorName = 'red';
  }

  // @ts-ignore
  const [backgroundColor, borderColor] = colors[colorName];
  const showName = !isFlowSocket || name !== 'flow';

  return (
    <div className="flex grow items-center justify-start h-7">
      {isFlowSocket && <FontAwesomeIcon icon={faCaretRight} color="#ffffff" size="lg" />}
      {showName && <div className="capitalize mr-2">{name}</div>}

      {!isFlowSocket && !connected && <InputFieldForValue {...rest} />}
      <Handle
        id={name}
        type="target"
        position={Position.Left}
        className={cx(borderColor, connected ? backgroundColor : 'bg-gray-800')}
        isValidConnection={(connection: Connection) => isValidConnection(connection, instance, specJSON)}
      />
    </div>
  );
};

export default InputSocket;
