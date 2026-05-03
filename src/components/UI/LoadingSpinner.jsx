export default function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-10 h-10 border-4',
  };

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`${sizes[size]} rounded-full border-slate-200 border-t-blue-500 animate-spin ${className}`}
    />
  );
}
