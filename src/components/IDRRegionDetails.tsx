import React from 'react';
import type { IDRRegion } from '../types.js';

interface IDRRegionDetailsProps {
  idrRegions: IDRRegion[];
}

export const IDRRegionDetails: React.FC<IDRRegionDetailsProps> = ({ idrRegions }) => {
  if (idrRegions.length === 0) {
    return (
      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-900 mb-3">IDR Region Details</h3>
        <div className="bg-gray-50 px-4 py-3 rounded border border-gray-200 text-center">
          <p className="text-sm text-gray-600">No IDR regions found for this protein</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium text-gray-900 mb-3">IDR Region Details</h3>
      <div className="grid gap-2">
        {idrRegions.map((region, index) => (
          <div
            key={index}
            className="bg-gray-50 px-4 py-2 rounded border border-gray-200"
          >
            <span className="text-sm text-gray-700">
              <span className="font-semibold">Region {index + 1}:</span> Position{' '}
              {region.start + 1} to {region.end + 1} ({region.end - region.start + 1}{' '}
              residues)
              {region.source && (
                <span className="text-gray-500 ml-2">• Source: {region.source}</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
