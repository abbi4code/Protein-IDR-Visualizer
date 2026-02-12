import React from 'react';
import type { IDRRegion } from '../types.js';

interface SequenceViewerProps {
  sequence: string;
  idrRegions: IDRRegion[];
}

// Color palette for different IDR regions (vibrant, accessible colors)
const IDR_COLORS = [
  'text-red-600',      // Region 1: Red
  'text-blue-600',     // Region 2: Blue
  'text-green-600',    // Region 3: Green
  'text-purple-600',   // Region 4: Purple
  'text-orange-600',   // Region 5: Orange
  'text-pink-600',     // Region 6: Pink
  'text-indigo-600',   // Region 7: Indigo
  'text-teal-600',     // Region 8: Teal
  'text-rose-600',     // Region 9: Rose
  'text-cyan-600',     // Region 10: Cyan
];

// Helper function: Find which IDR region (if any) a given index belongs to
// Returns the region index, or -1 if not in any IDR
const getIdrRegionIndex = (index: number, idrRegions: IDRRegion[]): number => {
  return idrRegions.findIndex((region) => index >= region.start && index <= region.end);
};

export const SequenceViewer: React.FC<SequenceViewerProps> = ({ sequence, idrRegions }) => {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-medium text-gray-900 mb-3">Protein Sequence</h3>
      <div className="bg-gray-50 p-4 rounded border border-gray-200 overflow-x-auto">
        <div className="font-mono text-sm leading-relaxed break-all">
          {sequence.split('').map((char, index) => {
            const regionIndex = getIdrRegionIndex(index, idrRegions);
            const isInIdr = regionIndex !== -1;
            const colorClass = isInIdr 
              ? IDR_COLORS[regionIndex % IDR_COLORS.length] 
              : 'text-black';
            
            return (
              <span
                key={index}
                className={`${colorClass} ${isInIdr ? 'font-semibold' : ''}`}
                title={`Position ${index + 1}: ${char}${isInIdr ? ` (IDR Region ${regionIndex + 1})` : ' (Ordered)'}`}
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
