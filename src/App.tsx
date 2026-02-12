import { useState } from 'react';
import type { ProteinData } from './types.js';
import { fetchProteinData } from './utils/api.js';
import { ProteinSearchInput } from './components/ProteinSearchInput.js';
import { ErrorMessage } from './components/ErrorMessage.js';
import { ProteinInfo } from './components/ProteinInfo.js';
import { SequenceViewer } from './components/SequenceViewer.js';
import { Legend } from './components/Legend.js';
import { IDRRegionDetails } from './components/IDRRegionDetails.js';
import { EmptyState } from './components/EmptyState.js';

function App() {
  const [proteinId, setProteinId] = useState('');
  const [selectedProtein, setSelectedProtein] = useState<ProteinData | null>(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFetchProtein = async () => {
    setError('');
    setIsLoading(true);
    const trimmedId = proteinId.trim().toUpperCase();

    if (!trimmedId) {
      setError('Please enter a protein ID');
      setSelectedProtein(null);
      setIsLoading(false);
      return;
    }

    try {
      const proteinData = await fetchProteinData(trimmedId);
      setSelectedProtein(proteinData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setSelectedProtein(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Intrinsically Disordered Region (IDR) Visualizer
          </h1>
          <p className="text-gray-600">
            Enter a UniProt protein ID to visualize disordered regions from the UniProt database
          </p>
        </div>

        {/* Search Input */}
        <ProteinSearchInput
          proteinId={proteinId}
          setProteinId={setProteinId}
          onFetch={handleFetchProtein}
          isLoading={isLoading}
        />

        {/* Error Message */}
        {error && <ErrorMessage message={error} />}

        {/* Protein Visualization */}
        {selectedProtein && (
          <div className="bg-white rounded-lg shadow p-6">
            <ProteinInfo protein={selectedProtein} />
            <SequenceViewer
              sequence={selectedProtein.sequence}
              idrRegions={selectedProtein.idrRegions}
            />
            <Legend />
            <IDRRegionDetails idrRegions={selectedProtein.idrRegions} />
          </div>
        )}

        {/* Empty State */}
        {!selectedProtein && !error && !isLoading && <EmptyState />}

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="text-blue-600 mb-3">
              <svg
                className="animate-spin h-12 w-12 mx-auto"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            </div>
            <p className="text-gray-600">Fetching protein data from UniProt...</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
