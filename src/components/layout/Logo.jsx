export default function Logo({ size = 120 }) {
  return (
    <div 
      style={{ 
        width: size, 
        height: size, 
        backgroundColor: '#FFFFFF', 
        borderRadius: '50%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      <svg viewBox="0 0 200 200" width="90%" height="90%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="90" stroke="#0A0A0A" strokeWidth="2" />
        <line x1="40" y1="80" x2="160" y2="80" stroke="#0A0A0A" strokeWidth="2" />
        <line x1="40" y1="120" x2="160" y2="120" stroke="#0A0A0A" strokeWidth="2" />
        <text x="100" y="108" textAnchor="middle" fill="#0A0A0A" fontSize="14" fontFamily="Playfair Display, serif" fontStyle="italic">
          +258 Corner Restaurant
        </text>
        <path d="M45 75 L45 65 M50 75 L50 65 M45 70 L50 70" stroke="#0A0A0A" strokeWidth="2" />
        <path d="M60 75 L60 65 M65 75 L65 65 M60 70 L65 70" stroke="#0A0A0A" strokeWidth="2" />
        <path d="M45 125 L45 135 M50 125 L50 135" stroke="#0A0A0A" strokeWidth="2" />
        <path d="M60 125 L60 135 M65 125 L65 135" stroke="#0A0A0A" strokeWidth="2" />
        <ellipse cx="100" cy="100" rx="20" ry="25" stroke="#0A0A0A" strokeWidth="2" />
        <path d="M140 65 L140 75 C140 80 145 80 145 75 L145 65" stroke="#0A0A0A" strokeWidth="2" />
        <ellipse cx="140" cy="135" rx="5" ry="8" stroke="#0A0A0A" strokeWidth="2" />
      </svg>
    </div>
  );
}