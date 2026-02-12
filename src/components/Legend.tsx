import React from 'react';

export const Legend: React.FC = () => {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-2">Legend</h3>
      <div className="space-y-1 text-sm">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="font-mono font-semibold text-red-600">Red</span>
            <span className="font-mono font-semibold text-blue-600">Blue</span>
            <span className="font-mono font-semibold text-green-600">Green</span>
            <span className="font-mono font-semibold text-purple-600">Purple</span>
            <span className="text-gray-700">etc.</span>
          </div>
          <span className="text-gray-700">= Intrinsically Disordered Regions (IDRs)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-black">Black</span>
          <span className="text-gray-700">= Ordered/Structured Region</span>
        </div>
      </div>
      <p className="text-xs text-gray-600 mt-3">
        Each IDR region is colored differently for easy identification. IDR annotations are retrieved from UniProt database.
      </p>
    </div>
  );
};
