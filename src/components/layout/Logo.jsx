export default function Logo({ size = 60, color = '#C5A059' }) {
  return (
    <div style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" stroke={color} strokeWidth="1.5" />
        <line x1="20" y1="40" x2="80" y2="40" stroke={color} strokeWidth="1" />
        <line x1="20" y1="60" x2="80" y2="60" stroke={color} strokeWidth="1" />
        <text x="50" y="54" textAnchor="middle" fill={color} fontSize="8" fontFamily="Playfair Display, serif" fontStyle="italic">
          +258 Corner
        </text>
        <path d="M22 38 L22 32 M25 38 L25 32 M22 35 L25 35" stroke={color} strokeWidth="1" />
        <path d="M30 38 L30 32 M33 38 L33 32 M30 35 L33 35" stroke={color} strokeWidth="1" />
        <path d="M22 62 L22 68 M25 62 L25 68" stroke={color} strokeWidth="1" />
        <path d="M30 62 L30 68 M33 62 L33 68" stroke={color} strokeWidth="1" />
        <ellipse cx="50" cy="50" rx="10" ry="12" stroke={color} strokeWidth="1" />
        <path d="M70 33 L70 38 C70 40 72 40 72 38 L72 33" stroke={color} strokeWidth="1" />
        <ellipse cx="70" cy="68" rx="2.5" ry="4" stroke={color} strokeWidth="1" />
      </svg>
    </div>
  );
}