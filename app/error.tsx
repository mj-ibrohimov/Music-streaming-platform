'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-red-900 bg-opacity-50 border border-red-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-2">Something went wrong!</h2>
        <p className="text-red-200 mb-4">{error.message}</p>
        <button
          onClick={reset}
          className="px-4 py-2 bg-primary-500 hover:bg-primary-600 rounded-lg"
        >
          Try again
        </button>
      </div>
    </div>
  );
}




