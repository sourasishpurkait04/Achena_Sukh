import React from 'react';
import { Heart, Target, Users, Award } from 'lucide-react';

const Stat = ({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}) => (
  <div className="flex items-center gap-2 rounded-xl bg-[#101010] border border-white/10 p-2 sm:gap-3 sm:p-4 hover:border-[#b0db9c]/40 transition">
    <div className="h-8 w-8 shrink-0 rounded-full bg-[#b0db9c]/15 flex items-center justify-center ring-1 ring-[#b0db9c]/25 sm:h-10 sm:w-10">
      <Icon className="h-4 w-4 text-[#b0db9c] sm:h-5 sm:w-5" aria-hidden="true" />
    </div>
    <div className="min-w-0">
      <div className="text-base font-semibold text-white sm:text-xl">{value}</div>
      <div className="text-sm text-gray-400">{label}</div>
    </div>
  </div>
);

const About = () => {
  return (
    <section id="about" className="relative py-20 bg-black" aria-labelledby="about-heading">
      {/* layered background accents */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0d0d0d] via-black to-black" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#b0db9c]/10 blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-[#0f0f0f] p-3">
              <div className="flex items-center justify-center md:shrink-0" style={{ contain: 'content' }}>
                <img
                  src="https://res.cloudinary.com/dtbgkad9m/image/upload/v1756875840/White_Yellow_Simple_Humanity_Starts_With_Charity_Instagram_Post_20250831_143938_0000_evlia5.jpg"
                  alt="Achena Sukh volunteers supporting community programs in West Bengal"
                  className="object-contain object-center max-w-full max-h-[70vh] md:max-h-[60vh] w-auto h-auto"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#b0db9c]/8 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2
              id="about-heading"
              className="text-4xl md:text-5xl font-extrabold mb-2 bg-gradient-to-r from-white to-[#b0db9c] bg-clip-text text-transparent"
            >
              About Achena Sukh
            </h2>

            <div className="mb-6 text-xs md:text-sm font-semibold tracking-widest uppercase text-gray-300">
              <time dateTime="2020-03-22">Estd - 22/03/2020</time>
            </div>

            <div className="space-y-5 text-lg leading-relaxed">
              <p className="text-gray-300">
                Welcome to <span className="font-semibold text-white">ACHENA SUKH</span>, a registered nonprofit charitable trust working with communities across Sundarban and West Bengal. We believe in deeper fulfillment: the happiness born from helping others and making a positive impact.
              </p>
              <p className="text-gray-300">
                Since 2020, our volunteers have supported underprivileged families through education, health, relief, dignity, and community development initiatives. Our registration number is IV-190400062/2021.
              </p>
              <p className="text-gray-400">
                Through our programs and initiatives, we strive to bring unknown happiness, alleviate pain, and create lasting impact. Join the journey toward a brighter tomorrow in the Sundarban region and beyond.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              <Stat icon={Heart} value="150,000+" label="People served" />
              <Stat icon={Target} value="5+" label="Years of experience" />
              <Stat icon={Users} value="75+" label="Villages covered" />
              <Stat icon={Award} value="5,000+" label="Hours of work" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
