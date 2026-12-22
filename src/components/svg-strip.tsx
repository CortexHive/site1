export default function SvgStrip() {
  return (
    <div aria-hidden="true" className="overflow-hidden bg-gradient-to-r from-sky-50 via-white to-amber-50">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-[72px] w-full">
        <defs><linearGradient id="strip-g" x1="0" x2="1"><stop offset="0" stopColor="#2563EB"/><stop offset=".55" stopColor="#06B6D4"/><stop offset="1" stopColor="#F59E0B"/></linearGradient></defs>
        <path className="svg-dash" d="M0 62C220 20 420 92 720 52S1180 8 1440 48" fill="none" stroke="url(#strip-g)" strokeWidth="3"/>
        {[180,520,900,1240].map((x,i)=>(<g key={x}><polygon points={`${x},18 ${x+28},34 ${x+28},66 ${x},82 ${x-28},66 ${x-28},34`} fill="none" stroke="url(#strip-g)" strokeWidth="2" opacity=".65"/><circle cx={x} cy="50" r="6" fill={i%2?"#F59E0B":"#06B6D4"}/></g>))}
      </svg>
    </div>
  );
}
