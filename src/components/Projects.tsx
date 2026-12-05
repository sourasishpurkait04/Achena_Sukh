import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Tag, Users } from 'lucide-react';

const Projects = () => {
  const project = {
    name: 'কম্বলই সম্বল',
    date: 'December - January (EveryWinter)',
    location: 'Kakdwip, Namkhana, Sagar, Nischintapur',
    image:
      'https://res.cloudinary.com/dtbgkad9m/image/upload/v1768230373/WhatsApp_Image_2026-01-12_at_19.39.49_xnkqqi.jpg',
    description: 'শীতকালে রাস্তার ভবঘুরে এবং শীতার্ত মানুষদের নতুন কম্বল বিতরণ করা হয়।',
    beneficiaries: 700,
  };

  return (
    <section className="relative overflow-hidden bg-[#0e0e0e] px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-[#0e0e0e] to-black" />
      <div className="relative mx-auto max-w-[992px]">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="bg-gradient-to-r from-white to-[#b0db9c] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
              Upcoming Projects
            </h2>
            <p className="mt-3 max-w-2xl text-base text-gray-400 sm:text-lg">
              Discover our latest initiatives and how they&apos;re making a difference
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2" aria-label="Project categories">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300">
              <Tag className="h-4 w-4 text-[#b0db9c]" aria-hidden="true" />
              Education
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300">
              <Tag className="h-4 w-4 text-[#b0db9c]" aria-hidden="true" />
              Community
            </span>
          </div>
        </div>

        <article className="relative grid overflow-hidden rounded-2xl border border-[#b0db9c]/50 bg-[#151515] lg:h-[360px] lg:grid-cols-[40%_60%]">
        <div className="relative h-[220px] overflow-hidden bg-[#181818] lg:h-full">
          <img
            src={project.image}
            alt={project.name}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="flex min-w-0 flex-col px-5 py-6 text-center lg:justify-center lg:px-10 lg:py-6">
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            {project.name}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            {project.description}
          </p>

          <dl className="mt-6 grid grid-cols-1 items-start gap-4 text-left text-sm text-[#a9e6a0] sm:grid-cols-[1fr_1.45fr_0.7fr]">
            <div className="flex items-start gap-2">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <dd className="leading-tight">December - January<br /><span>(EveryWinter)</span></dd>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <dd>{project.location}</dd>
            </div>
            <div className="flex items-start gap-2 sm:justify-end">
              <Users className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <dd>{project.beneficiaries} people</dd>
            </div>
          </dl>

          <div className="mt-6 grid grid-cols-1 gap-2 text-xs font-semibold sm:grid-cols-[1.05fr_1.55fr_0.55fr]">
            <span className="whitespace-nowrap rounded-full bg-[#b0db9c] px-3 py-2.5 text-black">
              December - January (EveryWinter)
            </span>
            <span className="whitespace-nowrap rounded-full border border-white/10 bg-[#202020] px-3 py-2.5 text-white">
              {project.location}
            </span>
            <span className="whitespace-nowrap rounded-full border border-white/10 bg-[#202020] px-3 py-2.5 text-white">
              {project.beneficiaries} people
            </span>
          </div>
        </div>
        </article>

        <div className="mt-8 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-[#2b2b2b] px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.03] hover:bg-[#b0db9c] hover:text-black hover:shadow-[0_0_30px_rgba(176,219,156,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b0db9c] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            aria-label="View all projects"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
