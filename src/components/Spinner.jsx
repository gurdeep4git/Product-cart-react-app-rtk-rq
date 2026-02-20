export default function Spinner({ size = "md", fullScreen = false }) {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-4",
    lg: "w-12 h-12 border-4",
  };

  const spinner = (
    <div
      className={`${sizeClasses[size]} border-purple-500 border-t-transparent 
                  rounded-full animate-spin`}
    />
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-purple-50">
        {spinner}
      </div>
    );
  }

  return spinner;
}
