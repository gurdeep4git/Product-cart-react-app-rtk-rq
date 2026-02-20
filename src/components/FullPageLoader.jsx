const FullPageLoader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-purple-50 to-gray-100 z-50">
      
      <div className="flex flex-col items-center gap-6">
        
        {/* Spinner */}
        <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>

        {/* Text */}
        <p className="text-purple-700 text-lg font-semibold tracking-wide">
          Loading...
        </p>

      </div>
    </div>
  );
};

export default FullPageLoader;
