export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl p-4 shadow animate-pulse border border-violet-100">
      <div className="h-6 bg-violet-200 w-1/3 rounded mb-3"></div>
      <div className="h-4 bg-violet-100 w-2/3 rounded mb-2"></div>
      <div className="h-4 bg-violet-100 w-1/2 rounded"></div>
    </div>
  );
}
