import React from "react";

interface ProductImageProps {
  productId: string;
  className?: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({ productId, className = "w-full h-48" }) => {
  // Let's render custom procedural SVG illustrations based on the productId
  switch (productId) {
    case "esp32-wroom":
      return (
        <div className={`relative flex items-center justify-center bg-slate-900 overflow-hidden rounded-xl ${className}`}>
          {/* PCB Grid Background */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>
          
          <svg className="w-4/5 h-4/5 drop-shadow-2xl" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Board Base (Matte Black/Dark Gray PCB) */}
            <rect x="20" y="15" width="160" height="120" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="2" />
            <rect x="24" y="19" width="152" height="112" rx="6" fill="#0f172a" />
            
            {/* Pins on both sides */}
            {Array.from({ length: 15 }).map((_, i) => (
              <g key={i}>
                {/* Left Pin Row */}
                <rect x="10" y={28 + i * 7} width="12" height="4" rx="1" fill="#cbd5e1" />
                <rect x="22" y={28 + i * 7} width="6" height="4" fill="#fbbf24" />
                {/* Right Pin Row */}
                <rect x="178" y={28 + i * 7} width="12" height="4" rx="1" fill="#cbd5e1" />
                <rect x="172" y={28 + i * 7} width="6" height="4" fill="#fbbf24" />
              </g>
            ))}
            
            {/* ESP32 Main Metal Shield Core */}
            <rect x="50" y="40" width="100" height="70" rx="4" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
            <rect x="53" y="43" width="94" height="64" rx="2" fill="#334155" />
            
            {/* PCB Antenna Trace */}
            <path d="M 25 25 L 35 25 L 35 30 L 45 30 L 45 25 L 55 25 L 55 30 L 65 30 L 65 25 L 75 25" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="25" y="32" width="50" height="3" fill="#10b981" />
            
            {/* Silicon chip on shield */}
            <rect x="75" y="60" width="50" height="40" rx="2" fill="#111827" stroke="#fbbf24" strokeWidth="1" />
            
            {/* Chip pins */}
            {Array.from({ length: 6 }).map((_, i) => (
              <g key={i}>
                <line x1="70" y1={65 + i * 6} x2="75" y2={65 + i * 6} stroke="#e2e8f0" strokeWidth="1.5" />
                <line x1="125" y1={65 + i * 6} x2="130" y2={65 + i * 6} stroke="#e2e8f0" strokeWidth="1.5" />
              </g>
            ))}
            
            {/* Text on Shield */}
            <text x="100" y="78" fill="#e2e8f0" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">ESP-WROOM-32</text>
            <text x="100" y="88" fill="#94a3b8" fontSize="6" fontFamily="monospace" textAnchor="middle">FCC ID: 2AC7Z-ESP32</text>
            <text x="100" y="96" fill="#fbbf24" fontSize="5" fontFamily="monospace" textAnchor="middle">WI-FI + BT + BLE</text>
            
            {/* LEDs (Power and Signal) */}
            <circle cx="150" cy="120" r="3" fill="#ef4444" className="animate-pulse" />
            <circle cx="160" cy="120" r="3" fill="#10b981" />
            
            {/* Micro USB Port */}
            <rect x="85" y="130" width="30" height="10" rx="2" fill="#64748b" stroke="#cbd5e1" strokeWidth="1" />
            <rect x="90" y="135" width="20" height="5" fill="#334155" />
          </svg>
        </div>
      );

    case "arduino-uno-r3":
      return (
        <div className={`relative flex items-center justify-center bg-teal-950 overflow-hidden rounded-xl ${className}`}>
          {/* PCB Grid Background */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>
          
          <svg className="w-4/5 h-4/5 drop-shadow-2xl" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Board Base (Turquoise / Dark Blue Arduino style) */}
            <rect x="15" y="15" width="170" height="120" rx="8" fill="#047857" stroke="#059669" strokeWidth="2" />
            <rect x="19" y="19" width="162" height="112" rx="6" fill="#064e3b" />
            
            {/* Headers (Female Pin Headers on Top and Bottom) */}
            {/* Top Header - Power & Analog */}
            <rect x="40" y="22" width="110" height="8" rx="1" fill="#111827" />
            {Array.from({ length: 14 }).map((_, i) => (
              <rect key={i} x={43 + i * 7.5} y="24" width="4" height="4" fill="#374151" stroke="#94a3b8" strokeWidth="0.5" />
            ))}
            
            {/* Bottom Header - Digital */}
            <rect x="50" y="118" width="100" height="8" rx="1" fill="#111827" />
            {Array.from({ length: 12 }).map((_, i) => (
              <rect key={i} x={53 + i * 7.5} y="120" width="4" height="4" fill="#374151" stroke="#94a3b8" strokeWidth="0.5" />
            ))}

            {/* ATmega328P Chip (DIP-28 Package) */}
            <rect x="65" y="65" width="80" height="22" rx="2" fill="#1f2937" stroke="#374151" strokeWidth="1" />
            <rect x="67" y="67" width="76" height="18" fill="#111827" />
            {/* Notch on chip */}
            <path d="M 67 71 C 69 71 70 73 70 76 C 70 79 69 81 67 81" stroke="#4b5563" strokeWidth="1.5" fill="none" />
            {/* ATmega pins */}
            {Array.from({ length: 14 }).map((_, i) => (
              <g key={i}>
                <line x1={70 + i * 5} y1="61" x2={70 + i * 5} y2="65" stroke="#cbd5e1" strokeWidth="1.5" />
                <line x1={70 + i * 5} y1="87" x2={70 + i * 5} y2="91" stroke="#cbd5e1" strokeWidth="1.5" />
              </g>
            ))}
            <text x="105" y="78" fill="#94a3b8" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">ATMEGA328P-PU</text>

            {/* USB Type B Port (Arduino style large metal port) */}
            <rect x="12" y="35" width="28" height="24" rx="2" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="1" />
            <rect x="8" y="39" width="4" height="16" rx="1" fill="#e2e8f0" />
            <rect x="18" y="41" width="16" height="12" fill="#1e293b" />

            {/* Power Jack */}
            <rect x="12" y="85" width="24" height="30" rx="3" fill="#111827" />
            <rect x="6" y="93" width="6" height="14" rx="1" fill="#374151" />
            <circle cx="24" cy="100" r="4" fill="#4b5563" />

            {/* Crystal Oscillator */}
            <rect x="150" y="55" width="15" height="8" rx="3" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
            <text x="157" y="61" fill="#475569" fontSize="4" fontWeight="bold" textAnchor="middle">16.000</text>

            {/* Reset Button (Red) */}
            <rect x="158" y="28" width="12" height="12" rx="2" fill="#475569" stroke="#94a3b8" strokeWidth="1" />
            <circle cx="164" cy="34" r="3.5" fill="#ef4444" />

            {/* Brand text */}
            <text x="110" y="45" fill="#10b981" fontSize="11" fontWeight="extrabold" fontFamily="sans-serif">ARDUINO</text>
            <text x="110" y="53" fill="#ffffff" fontSize="7" fontWeight="bold" fontFamily="monospace">UNO R3</text>
          </svg>
        </div>
      );

    case "hc-sr04":
      return (
        <div className={`relative flex items-center justify-center bg-cyan-950 overflow-hidden rounded-xl ${className}`}>
          {/* Wave ripple animations */}
          <div className="absolute w-20 h-20 border border-cyan-400/30 rounded-full animate-ping opacity-40"></div>
          
          <svg className="w-4/5 h-4/5 drop-shadow-2xl z-10" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* PCB Board (Blue/Cyan) */}
            <rect x="25" y="35" width="150" height="80" rx="6" fill="#0284c7" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="29" y="39" width="142" height="72" rx="4" fill="#0369a1" />
            
            {/* Ultrasonic Cylinders (Eyes) */}
            {/* Transmitter (T) */}
            <circle cx="65" cy="75" r="26" fill="#64748b" stroke="#cbd5e1" strokeWidth="2.5" />
            <circle cx="65" cy="75" r="22" fill="#1e293b" />
            <circle cx="65" cy="75" r="16" fill="none" stroke="#475569" strokeWidth="1.5" />
            <text x="65" y="78" fill="#e2e8f0" fontSize="10" fontWeight="bold" textAnchor="middle">T</text>
            {/* Aluminum mesh texture on T */}
            <line x1="49" y1="75" x2="81" y2="75" stroke="#475569" strokeWidth="0.5" strokeDasharray="2,2" />
            <line x1="65" y1="59" x2="65" y2="91" stroke="#475569" strokeWidth="0.5" strokeDasharray="2,2" />

            {/* Receiver (R) */}
            <circle cx="135" cy="75" r="26" fill="#64748b" stroke="#cbd5e1" strokeWidth="2.5" />
            <circle cx="135" cy="75" r="22" fill="#1e293b" />
            <circle cx="135" cy="75" r="16" fill="none" stroke="#475569" strokeWidth="1.5" />
            <text x="135" y="78" fill="#e2e8f0" fontSize="10" fontWeight="bold" textAnchor="middle">R</text>
            {/* Aluminum mesh texture on R */}
            <line x1="119" y1="75" x2="151" y2="75" stroke="#475569" strokeWidth="0.5" strokeDasharray="2,2" />
            <line x1="135" y1="59" x2="135" y2="91" stroke="#475569" strokeWidth="0.5" strokeDasharray="2,2" />

            {/* Header Pins (VCC, Trig, Echo, GND) at bottom center */}
            <rect x="85" y="108" width="30" height="6" fill="#111827" />
            {Array.from({ length: 4 }).map((_, i) => (
              <g key={i}>
                <rect x={88 + i * 6.5} y="112" width="2" height="10" fill="#fbbf24" />
                <rect x={87.5 + i * 6.5} y="109" width="3" height="3" fill="#cbd5e1" />
              </g>
            ))}
            
            {/* Labels */}
            <text x="100" y="48" fill="#e2e8f0" fontSize="6" fontFamily="monospace" textAnchor="middle">HC-SR04</text>
            <text x="100" y="105" fill="#38bdf8" fontSize="4" fontFamily="monospace" textAnchor="middle">VCC TRIG ECHO GND</text>
          </svg>
        </div>
      );

    case "dht22":
    case "dht11":
      const isDHT22 = productId === "dht22";
      const caseColor = isDHT22 ? "#e2e8f0" : "#3b82f6"; // DHT22 is white, DHT11 is bright blue
      const casingStroke = isDHT22 ? "#cbd5e1" : "#1d4ed8";
      return (
        <div className={`relative flex items-center justify-center bg-slate-900 overflow-hidden rounded-xl ${className}`}>
          <svg className="w-4/5 h-4/5 drop-shadow-2xl" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Little Board Base */}
            <rect x="60" y="100" width="80" height="30" rx="3" fill="#10b981" stroke="#059669" strokeWidth="1" />
            
            {/* Pins */}
            {Array.from({ length: 4 }).map((_, i) => (
              <rect key={i} x={90 + i * 6} y="120" width="2" height="18" fill="#fbbf24" />
            ))}

            {/* Sensor Casing (Mesh Casing) */}
            <rect x="70" y="30" width="60" height="75" rx="4" fill={caseColor} stroke={casingStroke} strokeWidth="2" />
            
            {/* Ventilation Slots Grid */}
            {Array.from({ length: 4 }).map((_, row) => (
              <g key={row}>
                {Array.from({ length: 3 }).map((_, col) => (
                  <rect
                    key={col}
                    x={76 + col * 16}
                    y={38 + row * 15}
                    width="10"
                    height="8"
                    rx="1"
                    fill="#1e293b"
                    stroke={isDHT22 ? "#94a3b8" : "#2563eb"}
                    strokeWidth="1"
                  />
                ))}
              </g>
            ))}

            {/* Small Spec Label */}
            <text x="100" y="112" fill="#ffffff" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
              {isDHT22 ? "DHT22" : "DHT11"}
            </text>
          </svg>
        </div>
      );

    case "arduino-nano":
      return (
        <div className={`relative flex items-center justify-center bg-slate-950 overflow-hidden rounded-xl ${className}`}>
          <svg className="w-4/5 h-4/5 drop-shadow-2xl" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Slim Board Base */}
            <rect x="40" y="30" width="120" height="90" rx="6" fill="#047857" stroke="#059669" strokeWidth="2" />
            <rect x="44" y="34" width="112" height="82" rx="4" fill="#064e3b" />

            {/* Blue Side Pin Rows */}
            {Array.from({ length: 15 }).map((_, i) => (
              <g key={i}>
                {/* Top pins */}
                <rect x={48 + i * 7} y="22" width="4" height="12" rx="0.5" fill="#cbd5e1" />
                <rect x={48 + i * 7} y="34" width="4" height="4" fill="#3b82f6" />
                {/* Bottom pins */}
                <rect x={48 + i * 7} y="116" width="4" height="12" rx="0.5" fill="#cbd5e1" />
                <rect x={48 + i * 7} y="112" width="4" height="4" fill="#3b82f6" />
              </g>
            ))}

            {/* ATmega328P Surface Mount Chip (TQFP-32 square) */}
            <rect x="85" y="60" width="30" height="30" rx="2" fill="#111827" stroke="#4b5563" strokeWidth="1.5" />
            {/* TQFP Pins */}
            {Array.from({ length: 5 }).map((_, i) => (
              <g key={i}>
                {/* Left */}
                <line x1="80" y1={65 + i * 5} x2="85" y2={65 + i * 5} stroke="#cbd5e1" strokeWidth="1" />
                {/* Right */}
                <line x1="115" y1={65 + i * 5} x2="120" y2={65 + i * 5} stroke="#cbd5e1" strokeWidth="1" />
                {/* Top */}
                <line x1={90 + i * 5} y1="55" x2={90 + i * 5} y2="60" stroke="#cbd5e1" strokeWidth="1" />
                {/* Bottom */}
                <line x1={90 + i * 5} y1="90" x2={90 + i * 5} y2="95" stroke="#cbd5e1" strokeWidth="1" />
              </g>
            ))}
            <circle cx="89" cy="64" r="1.5" fill="#94a3b8" />
            <text x="100" y="77" fill="#e2e8f0" fontSize="5" fontFamily="monospace" textAnchor="middle">MEGA</text>
            <text x="100" y="83" fill="#e2e8f0" fontSize="5" fontFamily="monospace" textAnchor="middle">328P</text>

            {/* Mini USB Port */}
            <rect x="32" y="62" width="16" height="26" rx="2" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="1" />
            <rect x="28" y="66" width="4" height="18" fill="#e2e8f0" />

            {/* Power LEDs */}
            <circle cx="130" cy="55" r="2" fill="#ef4444" />
            <text x="130" y="50" fill="#94a3b8" fontSize="4" textAnchor="middle">PWR</text>
            <circle cx="130" cy="70" r="2" fill="#10b981" />
            <text x="130" y="66" fill="#94a3b8" fontSize="4" textAnchor="middle">L</text>

            {/* Reset Button (Tiny Peach/Gold circle) */}
            <circle cx="130" cy="95" r="4.5" fill="#f97316" stroke="#ffffff" strokeWidth="0.5" />

            {/* Text labels */}
            <text x="100" y="47" fill="#ffffff" fontSize="6" fontWeight="bold" fontFamily="monospace" textAnchor="middle">ARDUINO NANO</text>
          </svg>
        </div>
      );

    case "sg90-servo":
      return (
        <div className={`relative flex items-center justify-center bg-slate-900 overflow-hidden rounded-xl ${className}`}>
          <svg className="w-4/5 h-4/5 drop-shadow-2xl" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Servo Body (Blue semi-transparent plastic look) */}
            <rect x="40" y="50" width="100" height="70" rx="4" fill="#2563eb" stroke="#3b82f6" strokeWidth="2" />
            <rect x="45" y="55" width="90" height="35" rx="2" fill="#1d4ed8" />
            
            {/* Mounting Ears */}
            <rect x="20" y="65" width="20" height="8" rx="1" fill="#2563eb" stroke="#3b82f6" strokeWidth="1" />
            <circle cx="28" cy="69" r="2" fill="#000" />
            <rect x="140" y="65" width="20" height="8" rx="1" fill="#2563eb" stroke="#3b82f6" strokeWidth="1" />
            <circle cx="152" cy="69" r="2" fill="#000" />

            {/* Gear Shaft / Top cylinder */}
            <circle cx="115" cy="50" r="18" fill="#1d4ed8" stroke="#3b82f6" strokeWidth="1" />
            <circle cx="115" cy="50" r="12" fill="#ffffff" />
            <circle cx="115" cy="50" r="4" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />

            {/* White Servo Horn (Aylanish qanoti) */}
            <rect x="75" y="45" width="80" height="10" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <circle cx="115" cy="50" r="5" fill="#f1f5f9" />
            {/* Horn Holes */}
            {Array.from({ length: 6 }).map((_, i) => (
              <circle key={i} cx={82 + i * 11 + (i > 3 ? 12 : 0)} cy="50" r="1.5" fill="#94a3b8" />
            ))}

            {/* Label Sticker */}
            <rect x="45" y="93" width="90" height="22" rx="1" fill="#facc15" />
            <text x="90" y="103" fill="#000000" fontSize="9" fontWeight="extrabold" fontFamily="sans-serif" textAnchor="middle">SG90</text>
            <text x="90" y="112" fill="#1e293b" fontSize="6" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Micro Servo 9g</text>

            {/* Wires (Brown, Red, Orange) coming from bottom */}
            <path d="M 60 120 C 60 135, 75 130, 80 145" stroke="#78350f" strokeWidth="2" fill="none" />
            <path d="M 63 120 C 63 135, 78 130, 83 145" stroke="#dc2626" strokeWidth="2" fill="none" />
            <path d="M 66 120 C 66 135, 81 130, 86 145" stroke="#ea580c" strokeWidth="2" fill="none" />
          </svg>
        </div>
      );

    case "oled-096-i2c":
      return (
        <div className={`relative flex items-center justify-center bg-slate-950 overflow-hidden rounded-xl ${className}`}>
          <svg className="w-4/5 h-4/5 drop-shadow-2xl" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* PCB Base (Blue) */}
            <rect x="30" y="25" width="140" height="100" rx="6" fill="#1e3a8a" stroke="#2563eb" strokeWidth="1.5" />
            <rect x="34" y="29" width="132" height="92" rx="4" fill="#172554" />

            {/* Pins header on top (VCC, GND, SCL, SDA) */}
            <rect x="80" y="16" width="40" height="8" rx="1" fill="#111827" />
            {Array.from({ length: 4 }).map((_, i) => (
              <g key={i}>
                <rect x={84 + i * 8} y="10" width="3" height="10" fill="#fbbf24" />
                <circle cx={85.5 + i * 8} cy="20" r="1.5" fill="#94a3b8" />
              </g>
            ))}
            <text x="100" y="36" fill="#93c5fd" fontSize="5" fontFamily="monospace" textAnchor="middle">GND VCC SCL SDA</text>

            {/* Screen Bezel (Black Glass) */}
            <rect x="40" y="44" width="120" height="72" rx="3" fill="#111827" stroke="#334155" strokeWidth="2" />
            <rect x="44" y="48" width="112" height="64" rx="1" fill="#000000" />

            {/* OLED Yellow Part (Top 25%) */}
            <rect x="48" y="52" width="104" height="14" fill="#facc15" fillOpacity="0.1" />
            <text x="52" y="62" fill="#facc15" fontSize="8" fontWeight="bold" fontFamily="monospace">UZ-ELEKTRON</text>
            <text x="148" y="62" fill="#facc15" fontSize="7" fontFamily="monospace" textAnchor="end">🔋 100%</text>
            <line x1="48" y1="68" x2="152" y2="68" stroke="#facc15" strokeWidth="1" strokeDasharray="2,2" />

            {/* OLED Blue Part (Bottom 75%) */}
            <rect x="48" y="70" width="104" height="38" fill="#38bdf8" fillOpacity="0.05" />
            
            {/* Draw a simulated Sine Wave or chart */}
            <path d="M 52 95 Q 65 75, 78 95 T 104 95 T 130 95 T 148 95" stroke="#38bdf8" strokeWidth="2" fill="none" className="animate-pulse" />
            <text x="100" y="105" fill="#38bdf8" fontSize="7" fontFamily="monospace" textAnchor="middle">ESP32 Ready...</text>

            {/* Golden Ribbon cable at bottom */}
            <rect x="80" y="116" width="40" height="8" fill="#d97706" />
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1={82 + i * 3} y1="116" x2={82 + i * 3} y2="124" stroke="#78350f" strokeWidth="1" />
            ))}
          </svg>
        </div>
      );

    case "relay-5v-1ch":
      return (
        <div className={`relative flex items-center justify-center bg-slate-900 overflow-hidden rounded-xl ${className}`}>
          <svg className="w-4/5 h-4/5 drop-shadow-2xl" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* PCB Board (Black) */}
            <rect x="30" y="25" width="140" height="100" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
            <rect x="34" y="29" width="132" height="92" rx="4" fill="#0f172a" />

            {/* Blue Relay Cube (Korpusi) */}
            <rect x="65" y="40" width="70" height="65" rx="3" fill="#0284c7" stroke="#0ea5e9" strokeWidth="2" />
            <rect x="69" y="44" width="62" height="57" rx="1" fill="#0369a1" />
            
            {/* Relay Label Text */}
            <text x="100" y="58" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">SRD-05VDC-SL-C</text>
            <text x="100" y="70" fill="#fbbf24" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">10A 250VAC</text>
            <text x="100" y="80" fill="#e2e8f0" fontSize="6" fontFamily="monospace" textAnchor="middle">10A 30VDC</text>
            
            {/* Schematic Logo symbol */}
            <path d="M 85 92 L 95 92 L 98 88 L 102 96 L 106 88 L 110 96 L 112 92 L 115 92" stroke="#cbd5e1" strokeWidth="1" fill="none" />

            {/* Terminal Blocks on left (for high voltage wires) */}
            <rect x="18" y="55" width="16" height="36" rx="2" fill="#047857" stroke="#059669" strokeWidth="1" />
            <rect x="24" y="59" width="10" height="8" fill="#374151" />
            <circle cx="29" cy="63" r="1.5" fill="#cbd5e1" />
            <rect x="24" y="79" width="10" height="8" fill="#374151" />
            <circle cx="29" cy="83" r="1.5" fill="#cbd5e1" />
            {/* Metal connector pins */}
            <rect x="10" y="61" width="8" height="4" fill="#cbd5e1" />
            <rect x="10" y="81" width="8" height="4" fill="#cbd5e1" />

            {/* Control Signal pins on right */}
            {Array.from({ length: 3 }).map((_, i) => (
              <g key={i}>
                <rect x="166" y="56 + i * 16" width="10" height="3" fill="#fbbf24" />
                <rect x="158" y="54 + i * 16" width="8" height="7" fill="#111827" />
              </g>
            ))}
            <text x="152" y="60" fill="#cbd5e1" fontSize="5" fontFamily="monospace" textAnchor="end">VCC</text>
            <text x="152" y="76" fill="#cbd5e1" fontSize="5" fontFamily="monospace" textAnchor="end">GND</text>
            <text x="152" y="92" fill="#cbd5e1" fontSize="5" fontFamily="monospace" textAnchor="end">IN</text>

            {/* LED indicator */}
            <circle cx="148" cy="40" r="2.5" fill="#22c55e" className="animate-pulse" />
          </svg>
        </div>
      );

    case "l298n-driver":
      return (
        <div className={`relative flex items-center justify-center bg-slate-900 overflow-hidden rounded-xl ${className}`}>
          <svg className="w-4/5 h-4/5 drop-shadow-2xl" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Board Base (Red PCB) */}
            <rect x="25" y="25" width="150" height="100" rx="6" fill="#dc2626" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="29" y="29" width="142" height="92" rx="4" fill="#991b1b" />

            {/* Large Aluminum Heat Sink (Radiator) in center */}
            <rect x="70" y="38" width="60" height="32" rx="2" fill="#475569" stroke="#64748b" strokeWidth="1" />
            {/* Radiator Fins */}
            {Array.from({ length: 9 }).map((_, i) => (
              <rect key={i} x={74 + i * 6} y="40" width="3" height="24" fill="#1e293b" />
            ))}
            {/* Main Chip L298N attached underneath heat sink */}
            <rect x="75" y="70" width="50" height="10" fill="#111827" />
            {Array.from({ length: 15 }).map((_, i) => (
              <line key={i} x1={77 + i * 3.2} y1="78" x2={77 + i * 3.2} y2="85" stroke="#cbd5e1" strokeWidth="1" />
            ))}

            {/* Blue Screw Terminals on left (Motor A) and right (Motor B) */}
            <rect x="18" y="65" width="11" height="28" rx="1" fill="#2563eb" />
            <circle cx="23" cy="72" r="2" fill="#374151" />
            <circle cx="23" cy="86" r="2" fill="#374151" />
            
            <rect x="171" y="65" width="11" height="28" rx="1" fill="#2563eb" />
            <circle cx="176" cy="72" r="2" fill="#374151" />
            <circle cx="176" cy="86" r="2" fill="#374151" />

            {/* Three terminal block at bottom (Power) */}
            <rect x="85" y="112" width="30" height="10" rx="1" fill="#2563eb" />
            <circle cx="90" cy="117" r="1.5" fill="#374151" />
            <circle cx="100" cy="117" r="1.5" fill="#374151" />
            <circle cx="110" cy="117" r="1.5" fill="#374151" />

            {/* Capacitors (Black Cylinders from top view) */}
            <circle cx="50" cy="45" r="10" fill="#111827" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="43" y="44" width="14" height="2" fill="#cbd5e1" />
            
            <circle cx="150" cy="45" r="10" fill="#111827" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="143" y="44" width="14" height="2" fill="#cbd5e1" />

            {/* Labels */}
            <text x="100" y="34" fill="#ffffff" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">L298N MOTOR DRIVER</text>
            <text x="100" y="108" fill="#fca5a5" fontSize="5" fontFamily="monospace" textAnchor="middle">VCC GND 5V</text>
            <text x="45" y="81" fill="#fca5a5" fontSize="5" fontFamily="monospace" textAnchor="middle">OUT1/2</text>
            <text x="155" y="81" fill="#fca5a5" fontSize="5" fontFamily="monospace" textAnchor="middle">OUT3/4</text>
          </svg>
        </div>
      );

    case "breadboard-830":
      return (
        <div className={`relative flex items-center justify-center bg-slate-100 overflow-hidden rounded-xl ${className}`}>
          <svg className="w-11/12 h-5/6 drop-shadow-md" viewBox="0 0 250 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* White/Cream Plastic Body */}
            <rect x="5" y="5" width="240" height="90" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
            <rect x="10" y="10" width="230" height="80" rx="2" fill="#f1f5f9" />

            {/* Center Divider Groove */}
            <rect x="10" y="48" width="230" height="4" fill="#cbd5e1" />

            {/* Power Rails (Red and Blue stripes) */}
            {/* Top Power Rail */}
            <line x1="15" y1="18" x2="235" y2="18" stroke="#ef4444" strokeWidth="1.5" />
            <line x1="15" y1="24" x2="235" y2="24" stroke="#3b82f6" strokeWidth="1.5" />
            {/* Bottom Power Rail */}
            <line x1="15" y1="76" x2="235" y2="76" stroke="#3b82f6" strokeWidth="1.5" />
            <line x1="15" y1="82" x2="235" y2="82" stroke="#ef4444" strokeWidth="1.5" />

            {/* Pin Holes Grid */}
            {/* Top half holes */}
            {Array.from({ length: 30 }).map((_, col) => (
              <g key={col}>
                {/* Power points */}
                <circle cx={18 + col * 7.2} cy="15" r="1.2" fill="#334155" />
                <circle cx={18 + col * 7.2} cy="21" r="1.2" fill="#334155" />
                
                {/* Signal columns */}
                {Array.from({ length: 5 }).map((_, row) => (
                  <circle key={row} cx={18 + col * 7.2} cy="30 + row * 4" r="1" fill="#64748b" />
                ))}
                
                {/* Bottom signal columns */}
                {Array.from({ length: 5 }).map((_, row) => (
                  <circle key={row} cx={18 + col * 7.2} cy="56 + row * 4" r="1" fill="#64748b" />
                ))}

                {/* Bottom power points */}
                <circle cx={18 + col * 7.2} cy="79" r="1.2" fill="#334155" />
                <circle cx={18 + col * 7.2} cy="85" r="1.2" fill="#334155" />
              </g>
            ))}

            {/* Colored jumper wires added for realism and high premium look! */}
            <path d="M 32 30 C 32 10, 68 10, 68 34" stroke="#10b981" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M 126 56 C 126 40, 162 40, 162 76" stroke="#f59e0b" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M 50 15 C 50 2, 110 2, 110 38" stroke="#ef4444" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "soil-moisture":
      return (
        <div className={`relative flex items-center justify-center bg-emerald-950 overflow-hidden rounded-xl ${className}`}>
          <svg className="w-4/5 h-4/5 drop-shadow-2xl" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Small Interface Controller Board (Green) */}
            <rect x="25" y="15" width="55" height="40" rx="3" fill="#047857" stroke="#059669" strokeWidth="1" />
            <rect x="29" y="19" width="47" height="32" rx="1" fill="#064e3b" />
            
            {/* Golden Contacts at bottom of small board */}
            {Array.from({ length: 2 }).map((_, i) => (
              <rect key={i} x={45 + i * 15} y="44" width="4" height="12" fill="#fbbf24" />
            ))}
            
            {/* Header Pins for microcontroller */}
            {Array.from({ length: 4 }).map((_, i) => (
              <rect key={i} x={30 + i * 6} y="8" width="2" height="10" fill="#fbbf24" />
            ))}

            {/* LM393 Chip */}
            <rect x="42" y="24" width="20" height="12" rx="1" fill="#111827" stroke="#374151" strokeWidth="0.5" />
            <text x="52" y="32" fill="#94a3b8" fontSize="4.5" fontFamily="monospace" textAnchor="middle">LM393</text>

            {/* Connecting wires with smooth physics loop */}
            <path d="M 47 48 C 40 70, 70 65, 80 85" stroke="#dc2626" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M 62 48 C 55 70, 85 65, 95 85" stroke="#111827" strokeWidth="1.5" fill="none" strokeLinecap="round" />

            {/* Moisture Sensor Probe (Fr4 board with two gold prongs) */}
            {/* Probe PCB Board Base */}
            <rect x="75" y="80" width="50" height="60" rx="4" fill="#064e3b" stroke="#059669" strokeWidth="1.5" />
            
            {/* The Two Long Prongs */}
            <rect x="83" y="90" width="10" height="45" rx="2" fill="#111827" />
            <rect x="85" y="92" width="6" height="41" rx="1" fill="#fbbf24" /> {/* Gold Contact Line */}
            
            <rect x="107" y="90" width="10" height="45" rx="2" fill="#111827" />
            <rect x="109" y="92" width="6" height="41" rx="1" fill="#fbbf24" /> {/* Gold Contact Line */}

            {/* Water droplet drawing */}
            <path d="M 100 68 C 100 74 95 78 90 78 C 85 78 80 74 90 64 C 100 74 100 74 100 68 Z" fill="#38bdf8" />
          </svg>
        </div>
      );

    default:
      // Generic electronics/chip vector
      return (
        <div className={`relative flex items-center justify-center bg-slate-900 overflow-hidden rounded-xl ${className}`}>
          <svg className="w-1/2 h-1/2 text-slate-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 5h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2z" />
          </svg>
        </div>
      );
  }
};
