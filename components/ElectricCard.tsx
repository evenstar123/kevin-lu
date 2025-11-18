import React from 'react';

interface ElectricCardProps {
  number: string;
  title: string;
  children: React.ReactNode;
  color?: string;
  delay?: string;
}

const ElectricCard: React.FC<ElectricCardProps> = ({ number, title, children, color = "#dd8448", delay="0s" }) => {
  // CSS variables for the electric effect, passed via style prop
  const styleVars = {
    '--electric-color': color,
  } as React.CSSProperties;

  return (
    <div className={`relative p-[2px] rounded-3xl overflow-hidden group animate-fade-in-up`} style={{ animationDelay: delay }}>
      {/* Background Gradient Container */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-black to-neutral-900 rounded-3xl" />
      
      {/* Electric Border Layers */}
      <div className="absolute inset-0 rounded-3xl border-2 border-[color:var(--electric-color)] opacity-50" style={styleVars}></div>
      
      {/* Turbulent Displacement Layer (The "Electric" wobble) */}
      <div 
        className="absolute -inset-[4px] border-2 border-[color:var(--electric-color)] rounded-3xl opacity-80 pointer-events-none"
        style={{ 
            ...styleVars,
            filter: 'url(#turbulent-displace)',
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col bg-neutral-950/80 backdrop-blur-sm rounded-[22px] overflow-hidden">
        <div className="p-8 pb-4 border-b border-white/5 bg-gradient-to-b from-white/5 to-transparent">
          <span className="font-mono text-6xl font-bold text-white/10 select-none block mb-2">{number}</span>
          <h3 className="font-mono text-2xl font-bold text-white tracking-tight">{title}</h3>
        </div>
        <div className="p-8 pt-6 flex-grow">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ElectricCard;