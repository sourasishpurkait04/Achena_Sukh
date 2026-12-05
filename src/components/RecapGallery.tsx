import React from 'react';
import { Share2 } from 'lucide-react';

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
  { label: 'সুখের আহার', value: 2700, display: '2,700+' },
  { label: 'রেশনিং প্রকল্প', value: 10, display: '10+' },
  { label: 'সুখের পোশাক', value: 103, display: '70+ children · 33+ women' },
  { label: 'কম্বলই সম্বল', value: 200, display: '200+' },
  { label: 'বৃক্ষরোপণ', value: 1200, display: '1,200+' },
  { label: 'রক্তদান শিবির', value: 75, display: '75+' },
];

const formatStatDisplay = (stat: (typeof recapStats)[number], progress: number) => {
  const currentValue = Math.round(stat.value * progress);

  if (stat.label === 'সুখের পোশাক') {
    const children = Math.round((70 / stat.value) * currentValue);
    const women = Math.round((33 / stat.value) * currentValue);
    return `${children}+ children · ${women}+ women`;
  }

  return `${currentValue.toLocaleString()}+`;
};

const chartBaseline = 320;
const chartBarWidth = 84;
const maxStatValue = Math.max(...recapStats.map((stat) => stat.value));
const chartPositions = recapStats.map((stat, index) => {
  const x = 88 + index * 165;
  const height = 34 + Math.sqrt(stat.value / maxStatValue) * 220;
  return { ...stat, x, height };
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

const RecapGallery = () => {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [isPaused, setIsPaused] = React.useState(false);
  const [shareMessage, setShareMessage] = React.useState('');
  const [chartProgress, setChartProgress] = React.useState(0);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let animationFrame = 0;
    let hasStarted = false;

    const startChartAnimation = () => {
      if (hasStarted) return;
      hasStarted = true;

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) {
        setChartProgress(1);
        return;
      }

      const startTime = performance.now();
      const duration = 1800;
      const animate = (now: number) => {
        const elapsed = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - (1 - elapsed) ** 3;
        setChartProgress(easedProgress);

        if (elapsed < 1) {
          animationFrame = window.requestAnimationFrame(animate);
        }
      };

      animationFrame = window.requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) startChartAnimation();
    }, { threshold: 0.25 });

    observer.observe(section);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  const shareRecapSection = async () => {
    const sectionUrl = 'https://achenasukh.com/#recap';
    const shareText = '## Celebrating 7 Successful Years of Achena Sukh';

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Celebrating 7 Successful Years of Achena Sukh',
          text: shareText,
          url: sectionUrl,
        });
        setShareMessage('Section link shared.');
        return;
      }

      await navigator.clipboard.writeText(`${shareText}\n${sectionUrl}`);
      setShareMessage('Section link copied.');
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;

      console.error('Unable to share the recap section link:', error);
      setShareMessage('Could not share the section link.');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="recap"
      aria-labelledby="recap-heading"
      className="scroll-mt-24 border-y border-[#f7933f]/25 bg-gradient-to-br from-[#17100b] via-[#0b0b0b] to-[#0d160d] px-4 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f7933f]">
              Moments that moved us
            </p>
            <button
              type="button"
              onClick={shareRecapSection}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#f7933f]/40 px-4 py-2 text-sm font-semibold text-gray-200 transition-colors hover:border-[#b0db9c] hover:text-[#b0db9c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0db9c]"
            >
              <Share2 size={16} aria-hidden="true" />
              Share
            </button>
          </div>
          {shareMessage && (
            <p className="mb-3 text-sm text-gray-400" role="status" aria-live="polite">
              {shareMessage}
            </p>
          )}
          <h2
            id="recap-heading"
            className="bg-gradient-to-r from-[#f8b15f] via-white to-[#b0db9c] bg-clip-text text-4xl font-extrabold text-transparent md:text-5xl"
          >
            Celebrating 7 Successful Years of Achena Sukh
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            A look back at the people, projects, and shared moments that shaped our year.
          </p>
        </div>

        <div
          aria-label="Impact moments gallery"
          className="relative overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="px-5 py-5 sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b0db9c]">Moments in motion</p>
            <p className="mt-2 text-sm text-gray-400">Scroll through the people and projects behind the impact.</p>
          </div>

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

        </div>

        <div
          aria-labelledby="impact-chart-heading"
          className="mt-8 p-4 sm:p-8"
        >
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#f7933f]">Impact in numbers</p>
                <h3 id="impact-chart-heading" className="mt-2 text-2xl font-bold text-[#b0db9c] sm:text-3xl">Our 2026 Impact</h3>
              </div>
              <p className="max-w-xs text-sm leading-6 text-gray-400 sm:text-right">Every moment is a small story of what we accomplished together.</p>
            </div>

            <div className="overflow-x-auto pb-2">
              <svg viewBox="0 0 1000 420" role="img" aria-labelledby="particle-chart-title particle-chart-description" className="min-w-[760px] w-full">
                <title id="particle-chart-title">2026 impact particle chart</title>
                <desc id="particle-chart-description">Particle bars showing six Achena Sukh initiatives and their 2026 impact values.</desc>
                <defs>
                  <linearGradient id="particle-green" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd08a" /><stop offset="0.45" stopColor="#f7933f" /><stop offset="1" stopColor="#b0db9c" /></linearGradient>
                  <filter id="particle-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                </defs>
                <line x1="54" y1={chartBaseline + 2} x2="946" y2={chartBaseline + 2} stroke="#2a2b2d" />
                {chartPositions.map((stat, index) => (
                  <g key={stat.label}>
                    <rect x={stat.x} y={chartBaseline - stat.height * chartProgress} width={chartBarWidth} height={Math.max(1, stat.height * chartProgress)} rx="10" fill="#1b1c1e" stroke="#27282a" />
                    {particlePoints(stat.x, chartBaseline - stat.height * chartProgress, stat.height * chartProgress, index).map((point) => (
                      <circle key={`${point.cx}-${point.cy}`} cx={point.cx} cy={point.cy} r={point.r} fill={index % 3 === 1 ? "#ffffff" : "url(#particle-green)"} className="particle-shimmer" style={{ animationDelay: `${point.delay}s` }} />
                    ))}
                    <text x={stat.x + chartBarWidth / 2} y={chartBaseline - stat.height * chartProgress - 16} textAnchor="middle" fill="#f2f2f2" fontSize="16" fontWeight="700">{formatStatDisplay(stat, chartProgress)}</text>
                    <text x={stat.x + chartBarWidth / 2} y={chartBaseline + 28} textAnchor="middle" fill="#b7b7b7" fontSize="13">{stat.label}</text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3 lg:grid-cols-6">
              {recapStats.map((stat) => (
                <div key={stat.label} className="rounded-xl bg-white/[0.035] px-3 py-3 text-center">
                  <p className="text-lg font-bold text-[#b0db9c]">{formatStatDisplay(stat, chartProgress)}</p>
                  <p className="mt-1 text-xs leading-5 text-gray-400">{stat.label}</p>
                </div>
              ))}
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
