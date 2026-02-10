'use client';

/**
 * Animated Gradient Background Component
 * Creates a smooth, organic animated gradient background
 */

export const BackgroundGradient = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Main animated gradient background */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-bg via-surface-light to-bg"
        style={{
          animation: 'gradientShift 12s ease-in-out infinite',
          backgroundSize: '400% 400%',
        }}
      />

      {/* Animated gradient orbs with different timing */}
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        style={{
          animation: 'float 6s ease-in-out infinite',
        }}
      />

      <div
        className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-15"
        style={{
          animation: 'float 8s ease-in-out infinite 2s',
        }}
      />

      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-15"
        style={{
          animation: 'float 10s ease-in-out infinite 4s',
        }}
      />

      {/* Additional subtle gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent pointer-events-none"
      />
    </div>
  );
};

export default BackgroundGradient;
