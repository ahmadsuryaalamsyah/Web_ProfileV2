export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-comic-bg dark:bg-comic-dark">
      <div className="text-center">
        {/* Comic-style loading */}
        <div className="relative inline-block">
          <div
            className="w-24 h-24 rounded-full border-4 border-comic-dark animate-spin"
            style={{
              borderTopColor: '#FFD400',
              borderRightColor: '#FF4D4D',
              borderBottomColor: '#4D9FFF',
              borderLeftColor: '#1A1A1A',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-comic text-3xl text-comic-dark dark:text-white animate-pulse">
              !
            </span>
          </div>
        </div>
        <p className="font-comic text-lg text-comic-dark dark:text-white mt-6 tracking-wider animate-pulse">
          Loading<span className="animate-bounce">...</span>
        </p>
      </div>
    </div>
  );
}
