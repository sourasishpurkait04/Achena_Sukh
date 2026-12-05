import React from 'react';

const recapImages = [
  {
    src: 'https://res.cloudinary.com/dtbgkad9m/image/upload/v1771808849/WhatsApp_Image_2026-02-21_at_14.56.17_dekwxp.jpg',
    alt: 'Achena Sukh community outreach in 2026',
  },
  {
    src: 'https://res.cloudinary.com/dtbgkad9m/image/upload/v1771808866/WhatsApp_Image_2026-02-23_at_06.34.32_erprxc.jpg',
    alt: 'Achena Sukh volunteers serving the community in 2026',
  },
  {
    src: 'https://res.cloudinary.com/dtbgkad9m/image/upload/v1771808858/WhatsApp_Image_2026-02-23_at_06.34.31_cpc0cm.jpg',
    alt: 'A 2026 Achena Sukh community moment',
  },
  {
    src: 'https://res.cloudinary.com/dtbgkad9m/image/upload/v1789325386/WhatsApp_Image_2026-09-14_at_00.08.10_me0y7k.jpg',
    alt: 'Achena Sukh project work in 2026',
  },
  {
    src: 'https://res.cloudinary.com/dtbgkad9m/image/upload/v1795199318/WhatsApp_Image_2026-11-20_at_23.55.49_vrzbgk.jpg',
    alt: 'Achena Sukh team and community in 2026',
  },
];

const recapStats = [
  { label: 'সুখের আহার', value: 2700, display: '2.7K' },
  { label: 'রেশনিং প্রকল্প', value: 10, display: '10' },
  { label: 'সুখের পোশাক', value: 103, display: '70 children · 33 women' },
  { label: 'কম্বলই সম্বল', value: 200, display: '200' },
  { label: 'বৃক্ষরোপণ', value: 1200, display: '1,200' },
  { label: 'রক্তদান শিবির', value: 75, display: '75+' },
];

const chartBaseline = 320;
const chartBarWidth = 84;
const maxStatValue = Math.max(...recapStats.map((stat) => stat.value));
const chartPositions = recapStats.map((stat, index) => {
  const x = 88 + index * 165;
  const height = 34 + Math.sqrt(stat.value / maxStatValue) * 220;
  return { ...stat, x, top: chartBaseline - height, height };
});

const particlePoints = (x: number, top: number, height: number, index: number) => {
  const points: { cx: number; cy: number; r: number; delay: number }[] = [];
  const rows = Math.max(3, Math.floor(height / 8));

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < 9; column += 1) {
      const seed = (row * 17 + column * 31 + index * 43) % 100;
      if (seed < 10) continue;
      points.push({
        cx: x + 9 + column * 8 + ((row * 3 + column * 5 + index) % 5),
        cy: chartBaseline - row * 8 - 5 - ((row + column + index) % 3),
        r: 1.3 + (seed % 5) / 5,
        delay: (row * 9 + column) * 0.012,
      });
    }
  }

  return points.filter((point) => point.cy >= top);
};

const arcDots = (fromX: number, fromTop: number, toX: number, toTop: number, index: number) => {
  const dots: { cx: number; cy: number; r: number; delay: number }[] = [];
  const midX = (fromX + toX) / 2;
  const peakY = Math.min(fromTop, toTop) - 82 - (index % 2) * 15;

  for (let dot = 0; dot < 26; dot += 1) {
    const t = dot / 25;
    dots.push({
      cx: (1 - t) ** 2 * fromX + 2 * (1 - t) * t * midX + t ** 2 * toX,
      cy: (1 - t) ** 2 * fromTop + 2 * (1 - t) * t * peakY + t ** 2 * toTop,
      r: 1.2 + (dot % 4) / 4,
      delay: dot * 0.035,
    });
  }

  return dots;
};

const RecapGallery = () => {
  const [isPaused, setIsPaused] = React.useState(false);

  return (
    <section
      aria-labelledby="recap-heading"
      className="border-y border-white/10 bg-[#0b0b0b] px-4 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#b0db9c]">
            Moments that moved us
          </p>
          <h2
            id="recap-heading"
            className="bg-gradient-to-r from-white to-[#b0db9c] bg-clip-text text-4xl font-extrabold text-transparent md:text-5xl"
          >
            2026 Recap
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            A look back at the people, projects, and shared moments that shaped our year.
          </p>
        </div>

        <div
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="recap-marquee-track flex w-max will-change-transform"
            style={{
              animation: 'recap-marquee-left 40s linear infinite',
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          >
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 gap-6" aria-hidden={copy === 1}>
                {recapImages.map((image) => (
                  <figure
                    key={`${copy}-${image.src}`}
                    className="group relative h-[12.5rem] w-80 shrink-0 overflow-hidden rounded-xl"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <figcaption className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  </figure>
                ))}
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 bg-[#111214] p-4 sm:p-8">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d6a947]">Impact in numbers</p>
                <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">আমাদের ২০২৬-এর প্রভাব</h3>
              </div>
              <p className="max-w-xs text-sm leading-6 text-gray-400 sm:text-right">প্রতিটি কণিকা আমাদের একসঙ্গে করা কাজের একটি ছোট্ট গল্প।</p>
            </div>

            <div className="overflow-x-auto pb-2">
              <svg viewBox="0 0 1000 420" role="img" aria-labelledby="particle-chart-title particle-chart-description" className="min-w-[760px] w-full">
                <title id="particle-chart-title">2026 impact particle chart</title>
                <desc id="particle-chart-description">Particle bars showing six Achena Sukh initiatives and their 2026 impact values.</desc>
                <defs>
                  <linearGradient id="particle-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3c764" /><stop offset="1" stopColor="#9b6821" /></linearGradient>
                  <filter id="particle-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                </defs>
                <line x1="54" y1={chartBaseline + 2} x2="946" y2={chartBaseline + 2} stroke="#2a2b2d" />
                {chartPositions.slice(0, -1).map((stat, index) => {
                  const next = chartPositions[index + 1];
                  return (
                    <g key={`arc-${stat.label}`} opacity="0.8" filter="url(#particle-glow)">
                      {arcDots(stat.x + chartBarWidth / 2, stat.top, next.x + chartBarWidth / 2, next.top, index).map((dot) => (
                        <circle key={`${dot.cx}-${dot.cy}`} cx={dot.cx} cy={dot.cy} r={dot.r} fill="#d6a947" className="particle-float" style={{ animationDelay: `${dot.delay}s` }} />
                      ))}
                    </g>
                  );
                })}
                {chartPositions.map((stat, index) => (
                  <g key={stat.label}>
                    <rect x={stat.x} y={stat.top} width={chartBarWidth} height={stat.height} rx="10" fill="#1b1c1e" stroke="#27282a" />
                    {particlePoints(stat.x, stat.top, stat.height, index).map((point) => (
                      <circle key={`${point.cx}-${point.cy}`} cx={point.cx} cy={point.cy} r={point.r} fill="url(#particle-gold)" className="particle-shimmer" style={{ animationDelay: `${point.delay}s` }} />
                    ))}
                    <text x={stat.x + chartBarWidth / 2} y={stat.top - 16} textAnchor="middle" fill="#f2f2f2" fontSize="16" fontWeight="700">{stat.display}</text>
                    <text x={stat.x + chartBarWidth / 2} y={chartBaseline + 28} textAnchor="middle" fill="#b7b7b7" fontSize="13">{stat.label}</text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3 lg:grid-cols-6">
              {recapStats.map((stat) => (
                <div key={stat.label} className="rounded-xl bg-white/[0.035] px-3 py-3 text-center">
                  <p className="text-lg font-bold text-[#e5bc58]">{stat.display}</p>
                  <p className="mt-1 text-xs leading-5 text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
      <style>{`
        @keyframes recap-marquee-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .recap-marquee-track {
            animation: none !important;
            transform: translateX(0) !important;
          }

          .particle-shimmer,
          .particle-float {
            animation: none !important;
          }
        }

        @keyframes particle-shimmer {
          0%, 100% { opacity: 0.58; transform: scale(0.92); }
          50% { opacity: 1; transform: scale(1.12); }
        }

        @keyframes particle-float {
          0%, 100% { opacity: 0.25; transform: translateY(2px); }
          50% { opacity: 0.95; transform: translateY(-5px); }
        }

        .particle-shimmer,
        .particle-float {
          transform-box: fill-box;
          transform-origin: center;
          animation: particle-shimmer 2.8s ease-in-out infinite;
        }

        .particle-float { animation-name: particle-float; animation-duration: 3.2s; }
      `}</style>
    </section>
  );
};

export default RecapGallery;
