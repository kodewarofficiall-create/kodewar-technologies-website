import { useEffect, useState } from 'react';
import { BrainCircuit, Cloud, Code2, Palette } from 'lucide-react';

const istFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

function getISTTime() {
  const parts = istFormatter.formatToParts(new Date());
  const time = Object.fromEntries(parts.map(({ type, value }) => [type, value]));

  return {
    hours: Number(time.hour),
    minutes: Number(time.minute),
    seconds: Number(time.second),
  };
}

const chips = [
  { label: 'Frontend', icon: Code2, className: 'hero-orb__chip--one' },
  { label: 'AI / ML', icon: BrainCircuit, className: 'hero-orb__chip--two' },
  { label: 'Cloud', icon: Cloud, className: 'hero-orb__chip--three' },
  { label: 'UI / UX', icon: Palette, className: 'hero-orb__chip--four' },
];

const particles = Array.from({ length: 10 }, (_, i) => `hero-orb__spark--${i + 1}`);

export default function HeroOrbital() {
  const [time, setTime] = useState(getISTTime);

  useEffect(() => {
    let intervalId;
    const timeoutId = window.setTimeout(() => {
      setTime(getISTTime());
      intervalId = window.setInterval(() => setTime(getISTTime()), 1000);
    }, 1000 - (Date.now() % 1000));

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, []);

  const hourAngle = ((time.hours % 12) + time.minutes / 60 + time.seconds / 3600) * 30;
  const minuteAngle = (time.minutes + time.seconds / 60) * 6;
  const secondAngle = time.seconds * 6;

  return (
    <div className="hero-orb" aria-label="KODEWAR orbital technology visual">
      <div className="hero-orb__grid" aria-hidden="true" />
      <div className="hero-orb__glow" aria-hidden="true" />

      <div className="hero-orb__ring hero-orb__ring--outer" aria-hidden="true">
        <span className="hero-orb__node hero-orb__node--one" />
      </div>
      <div className="hero-orb__ring hero-orb__ring--mid" aria-hidden="true">
        <span className="hero-orb__node hero-orb__node--two" />
        <span className="hero-orb__node hero-orb__node--three" />
      </div>
      <div className="hero-orb__ring hero-orb__ring--inner" aria-hidden="true" />

      <svg className="hero-orb__trails" viewBox="0 0 400 400" aria-hidden="true">
        <defs>
          <linearGradient id="orb-trail-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#444444" stopOpacity="0" />
            <stop offset="52%" stopColor="#E5E5E5" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#C0C0C0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="orb-trail-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#C0C0C0" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#8A8A8A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="hero-orb__trail hero-orb__trail--a">
          <circle cx="200" cy="200" r="172" pathLength="100" fill="none" stroke="url(#orb-trail-a)" strokeWidth="1.6" strokeDasharray="16 84" strokeLinecap="round" />
        </g>
        <g className="hero-orb__trail hero-orb__trail--b">
          <circle cx="200" cy="200" r="126" pathLength="100" fill="none" stroke="url(#orb-trail-b)" strokeWidth="1.2" strokeDasharray="9 91" strokeLinecap="round" />
        </g>
      </svg>

      <div className="hero-orb__sweep" aria-hidden="true" />

      <div className="hero-orb__core">
        <span className="hero-orb__pulse" aria-hidden="true" />
        <div
          className="hero-orb__core-inner"
          role="img"
          aria-label="Live analog clock showing India Standard Time"
          style={{
            position: 'relative',
            display: 'block',
            overflow: 'hidden',
            background: '#080808',
            border: '1px solid rgba(189, 189, 189, 0.72)',
            boxShadow: '0 0 0 5px rgba(255,255,255,0.035), 0 0 36px rgba(255,255,255,0.2), inset 0 2px 8px rgba(255,255,255,0.18), inset 0 -12px 24px rgba(0,0,0,0.9)',
          }}
        >
          <svg
            viewBox="0 0 240 240"
            aria-hidden="true"
            focusable="false"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          >
            <defs>
              <radialGradient id="ist-clock-face" cx="50%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#222222" />
                <stop offset="68%" stopColor="#101010" />
                <stop offset="100%" stopColor="#080808" />
              </radialGradient>
              <linearGradient id="ist-clock-metal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                <stop offset="48%" stopColor="#666666" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.72" />
              </linearGradient>
            </defs>
            <circle cx="120" cy="120" r="119" fill="url(#ist-clock-face)" />
            <circle cx="120" cy="120" r="116" fill="none" stroke="url(#ist-clock-metal)" strokeWidth="1.5" />
            <circle cx="120" cy="120" r="103" fill="none" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="0.7" />

            <g className="hero-clock__markers">
              {Array.from({ length: 60 }, (_, index) => {
                const isHourMark = index % 5 === 0;
                return (
                  <line
                    key={`mark-${index}`}
                    x1="120"
                    y1={isHourMark ? 13 : 17}
                    x2="120"
                    y2={isHourMark ? 27 : 21}
                    transform={`rotate(${index * 6} 120 120)`}
                    stroke={isHourMark ? '#FFFFFF' : '#BDBDBD'}
                    strokeOpacity={isHourMark ? 0.95 : 0.72}
                    strokeWidth={isHourMark ? 2 : 1}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>

            {Array.from({ length: 12 }, (_, index) => {
              const angle = (index * 30 - 90) * (Math.PI / 180);
              const x = 120 + Math.cos(angle) * 80;
              const y = 120 + Math.sin(angle) * 80;
              return (
                <text
                  key={`number-${index}`}
                  x={x}
                  y={y}
                  fill="#FFFFFF"
                  fontFamily="Arial, sans-serif"
                  fontSize="13"
                  fontWeight="500"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {index === 0 ? 12 : index}
                </text>
              );
            })}

            <g
              className="hero-clock__hand--hour"
              transform={`rotate(${hourAngle} 120 120)`}
            >
              <line x1="120" y1="77" x2="120" y2="120" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
              <line x1="120" y1="81" x2="120" y2="120" stroke="#BDBDBD" strokeOpacity="0.45" strokeWidth="1" />
            </g>
            <g
              className="hero-clock__hand--minute"
              transform={`rotate(${minuteAngle} 120 120)`}
            >
              <line x1="120" y1="56" x2="120" y2="120" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="120" y1="61" x2="120" y2="120" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
            </g>
            <g
              className="hero-clock__hand--second"
              transform={`rotate(${secondAngle} 120 120)`}
            >
              <line x1="120" y1="45" x2="120" y2="120" stroke="#BDBDBD" strokeWidth="1.25" strokeLinecap="round" />
              <circle cx="120" cy="138" r="3" fill="#BDBDBD" />
            </g>
            <circle cx="120" cy="120" r="7" fill="#FFFFFF" stroke="#666666" strokeWidth="2" />
          </svg>

          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '22%',
              aspectRatio: '1',
              transform: 'translate(-50%, -50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              borderRadius: '50%',
              border: '1px solid rgba(189,189,189,0.72)',
              background: 'radial-gradient(circle at 50% 30%, #222222, #080808 72%)',
              boxShadow: '0 0 0 3px rgba(8,8,8,0.9), inset 0 1px 3px rgba(255,255,255,0.2)',
            }}
          >
            <img
              src="/assets/emblem.png"
              alt=""
              width="208"
              height="204"
              style={{ width: '42%', height: '42%', objectFit: 'contain', filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.4))' }}
            />
            <span
              style={{
                color: '#FFFFFF',
                fontFamily: 'var(--font-mono)',
                fontSize: 'clamp(4px, 0.65vw, 7px)',
                letterSpacing: '0.1em',
                lineHeight: 1,
              }}
            >
              KODEWAR
            </span>
          </div>
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 5,
              height: 5,
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              background: '#FFFFFF',
              boxShadow: '0 0 5px rgba(255,255,255,0.8)',
            }}
          />
        </div>
      </div>

      {chips.map(({ label, icon: Icon, className }) => (
        <span className={`hero-orb__chip ${className}`} key={label}>
          <Icon size={14} />
          {label}
        </span>
      ))}

      <div className="hero-orb__sparks" aria-hidden="true">
        {particles.map((className) => (
          <span key={className} className={`hero-orb__spark ${className}`} />
        ))}
      </div>
    </div>
  );
}
