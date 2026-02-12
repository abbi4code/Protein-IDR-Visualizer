import React from 'react';
import type { IDRRegion } from '../types.js';

interface SequenceViewerProps {
  sequence: string;
  idrRegions: IDRRegion[];
}

// Helper function: Check if a given index falls within any IDR region
const isInIdr = (index: number, idrRegions: IDRRegion[]): boolean => {
  return idrRegions.some((region) => index >= region.start && index <= region.end);
};

export const SequenceViewer: React.FC<SequenceViewerProps> = ({ sequence, idrRegions }) => {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-medium text-gray-900 mb-3">Protein Sequence</h3>
      <div className="bg-gray-50 p-4 rounded border border-gray-200 overflow-x-auto">
        <div className="font-mono text-sm leading-relaxed break-all">
          {sequence.split('').map((char, index) => {
            const inIdr = isInIdr(index, idrRegions);
            return (
              <span
                key={index}
                className={inIdr ? 'text-red-600 font-semibold' : 'text-black'}
                title={`Position ${index + 1}: ${char}${inIdr ? ' (IDR)' : ' (Ordered)'}`}
              >
                {char}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
