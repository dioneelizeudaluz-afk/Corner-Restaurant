export default function Logo({ size = 60, className = '' }) {
  return (
    <div 
      className={`flex items-center justify-center overflow-hidden rounded-full bg-white ${className}`} 
      style={{ width: size, height: size }}
    >
      <img 
        src="/asset/images/file_00000000ad088211bd521c42814b4896.png" 
        alt="+258 Corner Restaurant Logo" 
        className="w-full h-full object-contain p-1"
      />
    </div>
  );
}