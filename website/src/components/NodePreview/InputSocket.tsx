import React from 'react';
import { Icon } from '@iconify/react';
import { colors, valueTypeColorMap } from './utils/colors';
import type { InputSocketSpecJSON } from '@behave-graph/core';
import { AutoSizeInput } from './AutoSizeInput';

export type InputSocketProps = {
  value: InputSocketSpecJSON['defaultValue'];
} & InputSocketSpecJSON;

export default function InputSocket({ value, name, valueType, defaultValue }: InputSocketProps) {
  const isFlowSocket = valueType === 'flow';

  let colorName = valueTypeColorMap[valueType];
  if (colorName === undefined) {
    colorName = 'red';
  }

  const [_, borderColor] = colors[colorName];
  const showName = !isFlowSocket || name !== 'flow';

  return (
    <div
      style={{
        display: 'flex',
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'start',
        height: '7px',
      }}
    >
      {isFlowSocket && <Icon style={{ color: '#ffffff', fontSize: '.75rem' }} icon="mdi:chevron-right" />}
      {!isFlowSocket && (
        <Icon style={{ color: borderColor, fontSize: '.75rem', marginRight: '2px' }} icon="mdi:circle-outline" />
      )}
      {showName && (
        <div
          style={{
            textTransform: 'capitalize',
            marginRight: '2px',
          }}
        >
          {name}
        </div>
      )}
      {!isFlowSocket && (
        <>
          {valueType === 'string' && (
            <AutoSizeInput
              type="text"
              style={{
                backgroundColor: '#6b7280',
                color: '#ffffff',
                padding: '1px 2px',
                border: 'none',
                borderRadius: '4px',
              }}
              value={String(value ?? defaultValue ?? '')}
              readOnly
            />
          )}
          {valueType === 'number' && (
            <AutoSizeInput
              type="number"
              style={{
                backgroundColor: '#6b7280',
                color: '#ffffff',
                padding: '1px 2px',
                border: 'none',
                borderRadius: '4px',
              }}
              value={String(value ?? defaultValue ?? '')}
              readOnly
            />
          )}
          {valueType === 'float' && (
            <AutoSizeInput
              type="number"
              style={{
                backgroundColor: '#6b7280',
                color: '#ffffff',
                padding: '1px 2px',
                border: 'none',
                borderRadius: '4px',
              }}
              value={String(value ?? defaultValue ?? '')}
              readOnly
            />
          )}
          {valueType === 'integer' && (
            <AutoSizeInput
              type="number"
              style={{
                backgroundColor: '#6b7280',
                color: '#ffffff',
                padding: '1px 2px',
                border: 'none',
                borderRadius: '4px',
              }}
              value={String(value ?? defaultValue ?? '')}
              readOnly
            />
          )}
          {valueType === 'boolean' && (
            <input
              type="checkbox"
              style={{
                backgroundColor: '#6b7280',
                color: '#ffffff',
                padding: '1px 2px',
                border: 'none',
                borderRadius: '4px',
              }}
              checked={Boolean(value ?? defaultValue)}
              readOnly
            />
          )}
        </>
      )}
    </div>
  );
}
