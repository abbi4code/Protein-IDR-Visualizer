import React from 'react';

export const Legend: React.FC = () => {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-2">Legend</h3>
      <div className="space-y-1 text-sm">
        <div className="flex items-center gap-2">
          <span className="font-mono font-semibold text-red-600">Red</span>
          <span className="text-gray-700">= Intrinsically Disordered Region (IDR)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-black">Black</span>
          <span className="text-gray-700">= Ordered Region</span>
        </div>
      </div>
      <p className="text-xs text-gray-600 mt-3">
        IDR annotations are retrieved from UniProt database
      </p>
    </div>
  );
};
