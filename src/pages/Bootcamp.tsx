import React, { lazy, Suspense, useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Code2,
  Download,
  GraduationCap,
  MapPin,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import GradientASCII from "../components/GradientASCII";
import type { MagicBentoItem } from "../components/MagicBento";
import { submitToGoogleSheet } from "../googleSheet";

const MagicBento = lazy(() => import("../components/MagicBento"));

const learningAreas = [
  { icon: Sparkles, title: "Introduction to AI", text: "Understand AI, Generative AI, AI assistants, prompt engineering, everyday uses, benefits and limitations." },
  { icon: Code2, title: "Building with AI", text: "See how AI can support website creation, application ideas, coding, debugging, design and digital products." },
  { icon: Target, title: "Career guidance", text: "Explore education streams after Class 10, pathways after Class 12, and technology and non-technology careers." },
];

const demonstrations = [
  { number: "01", title: "Create and deploy a website", text: "Watch an idea become a simple website with AI-assisted planning, content, interface design, preview and deployment.", outcome: "Turn an idea into a real website." },
  { number: "02", title: "Build a real-life project", text: "Start with a problem, plan the features and create a simple prototype such as a student directory or school information portal.", outcome: "Connect problem-solving with technology." },
  { number: "03", title: "Develop an app prototype", text: "Explore app ideas, screen structure, interface design, starter code, application logic, testing and improvement with AI assistance.", outcome: "Understand the basic app-development process." },
];

const bootcampBentoItems: MagicBentoItem[] = [
  { label: "DISCOVER", title: "AI in everyday life", description: "Understand how AI tools can help with learning, ideas and daily tasks.", visual: "analytics" },
  { label: "CREATE", title: "Websites and apps", description: "See how to turn an idea into a useful digital product.", visual: "dashboard" },
  { label: "COLLABORATE", title: "Build ideas together", description: "Learn how teamwork helps shape and improve a project.", visual: "collaboration" },
  { label: "PRACTISE", title: "Smart workflows", description: "Explore ways technology can simplify repetitive work.", visual: "automation", rowSpan: 2 },
  { label: "EXPLORE", title: "AI tools", description: "Discover how different tools support real-world projects.", visual: "integration" },
  { label: "STAY SAFE", title: "Responsible technology", description: "Protect privacy and use AI thoughtfully and safely.", visual: "security" },
];

const careerPaths = [
  { title: "Software, web or app developer", details: "Design, build, test and improve software, websites or mobile apps using code and problem-solving." },
  { title: "Data analyst or AI/ML engineer", details: "Data analysts find useful patterns in information. AI and machine-learning engineers build systems that learn from data." },
  { title: "Cybersecurity or cloud professional", details: "Cybersecurity professionals help protect devices, networks and information. Cloud professionals work with online computing, storage and services." },
  { title: "Business analyst or entrepreneur", details: "Business analysts identify needs and help teams choose solutions. Entrepreneurs develop ideas into products, services or organisations." },
  { title: "UI/UX or graphic designer", details: "UI/UX designers make digital products clear and easy to use. Graphic designers communicate ideas through visual layouts and images." },
  { title: "Digital marketing or research professional", details: "Digital marketers help people discover products and services online. Research professionals gather and analyse information to answer questions." },
];

const bootcampStartTime = new Date("2026-12-20T09:30:00+05:30").getTime();

const BootcampCountdown = () => {
  const [secondsRemaining, setSecondsRemaining] = useState(() => Math.max(0, Math.floor((bootcampStartTime - Date.now()) / 1000)));

  useEffect(() => {
    let intervalId: number;
    const updateCountdown = () => {
      const remaining = Math.max(0, Math.floor((bootcampStartTime - Date.now()) / 1000));
      setSecondsRemaining(remaining);
      if (remaining === 0) window.clearInterval(intervalId);
    };

    intervalId = window.setInterval(updateCountdown, 1000);
    updateCountdown();
    return () => window.clearInterval(intervalId);
  }, []);

  const venueDetails = (
    <div className="bootcamp-venue mt-4 rounded-xl border px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em]">Venue</p>
      <p className="mt-1 flex items-center justify-center gap-2 text-xl font-bold">
        <img
          src="https://fonts.gstatic.com/s/i/productlogos/meet_2020q4/v6/web-48dp/logo_meet_2020q4_color_1x_web_48dp.png"
          alt=""
          aria-hidden="true"
          className="h-8 w-8"
        />
        Google Meet
      </p>
    </div>
  );

  if (secondsRemaining === 0) {
    return (
      <div className="mx-auto mt-6 max-w-sm text-center lg:max-w-2xl">
        <p className="text-sm font-semibold text-[#b0db9c]">The bootcamp has started!</p>
        {venueDetails}
      </div>
    );
  }

  const days = Math.floor(secondsRemaining / 86400);
  const hours = Math.floor((secondsRemaining % 86400) / 3600);
  const minutes = Math.floor((secondsRemaining % 3600) / 60);
  const seconds = secondsRemaining % 60;
  const units = [
    ["Days", days],
    ["Hours", hours],
    ["Minutes", minutes],
    ["Seconds", seconds],
  ] as const;

  return (
    <div className="mx-auto mt-6 max-w-sm text-center lg:max-w-2xl">
      <div className="bootcamp-event-date mb-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 lg:py-4">
          <p className="text-3xl font-bold lg:text-5xl">20</p>
          <p className="text-sm lg:text-base">December</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 lg:py-4">
          <p className="text-3xl font-bold lg:text-5xl">9:30</p>
          <p className="text-sm lg:text-base">A.M.</p>
        </div>
      </div>
      <p className="mb-3 text-sm font-semibold text-[#b0db9c] lg:text-lg">A New world of technology awaits you!</p>
      <div
        role="timer"
        aria-label={`Time remaining: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`}
        className="grid grid-cols-4 gap-2 lg:gap-3"
      >
        {units.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2 text-center lg:py-3">
            <p className="text-xl font-bold tabular-nums text-white lg:text-3xl">{String(value).padStart(2, "0")}</p>
            <p className="text-[10px] uppercase tracking-wider text-gray-400 lg:text-xs">{label}</p>
          </div>
        ))}
      </div>
      {venueDetails}
    </div>
  );
};

const BootcampDemoPreview = () => {
  const [shareMessage, setShareMessage] = useState("");

  const shareDemoSection = async () => {
    const sectionUrl = "https://achenasukh.com/bootcamp#bootcamp-2026";
    const shareText = "Explore the AI and technology bootcamp.";

    try {
      if (navigator.share) {
        await navigator.share({
          title: "AI & Technology Online Bootcamp",
          text: shareText,
          url: sectionUrl,
        });
        setShareMessage("Section link shared.");
        return;
      }

      await navigator.clipboard.writeText(`${shareText}\n${sectionUrl}`);
      setShareMessage("Section link copied.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;

      console.error("Unable to share the bootcamp demo section link:", error);
      setShareMessage("Could not share the section link.");
    }
  };

  return (
    <figure id="bootcamp-2026" className="mx-auto mt-8 w-full max-w-5xl scroll-mt-24">
      <img
        src="https://res.cloudinary.com/dtbgkad9m/image/upload/v1796718741/AI_Pathways_Desktop_16x9_xj2rms.png"
        alt="AI Pathways Future Skills Conference poster"
        loading="lazy"
        className="h-auto w-full rounded-2xl border border-white/10 object-cover"
      />
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <a
          href="https://res.cloudinary.com/dtbgkad9m/image/upload/fl_attachment:AI-Pathways-Future-Skills-Conference/v1796718741/AI_Pathways_Desktop_16x9_xj2rms.png"
          download="AI-Pathways-Future-Skills-Conference.png"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:border-[#fb923c] hover:text-[#fb923c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fb923c]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download image
        </a>
        <button
          type="button"
          onClick={shareDemoSection}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:border-[#b0db9c] hover:text-[#b0db9c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b0db9c]"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          Share section
        </button>
      </div>
      {shareMessage && (
        <p className="mt-3 text-center text-sm text-gray-400" role="status" aria-live="polite">
          {shareMessage}
        </p>
      )}
    </figure>
  );
};

const Bootcamp = () => {
  const [typedPhrase, setTypedPhrase] = useState("");
  const [registrationStatus, setRegistrationStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [registrationError, setRegistrationError] = useState("");

  useEffect(() => {
    const phrase = "AI & technology.";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedPhrase(phrase);
      return;
    }

    let characterIndex = 0;
    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        characterIndex += 1;
        setTypedPhrase(phrase.slice(0, characterIndex));
        if (characterIndex === phrase.length) window.clearInterval(intervalId);
      }, 80);
    }, 4000);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  const handleRegistrationSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setRegistrationStatus("submitting");
    setRegistrationError("");

    try {
      const submittedForm = new FormData(form);
      if (submittedForm.get("bot-field")) {
        throw new Error("Spam check failed");
      }

      const formData = {
        studentName: String(submittedForm.get("student-name") || "").trim(),
        studentClass: String(submittedForm.get("student-class") || "").trim(),
        school: String(submittedForm.get("school") || "").trim(),
        academicStream: String(submittedForm.get("stream") || "").trim(),
        email: String(submittedForm.get("email") || "").trim(),
        phone: String(submittedForm.get("student-phone") || "").trim(),
        interestedDomain: String(submittedForm.get("interested-domain") || "").trim(),
        parentName: String(submittedForm.get("guardian-name") || "").trim(),
        parentPhone: String(submittedForm.get("guardian-phone") || "").trim(),
      };

      await submitToGoogleSheet(formData);
      form.reset();
      setRegistrationStatus("success");
    } catch (error) {
      console.error("Bootcamp registration failed", error);
      setRegistrationError(
        error instanceof Error && error.message.includes("VITE_GOOGLE_SCRIPT_URL")
          ? "Google Sheets is not connected yet. Add VITE_GOOGLE_SCRIPT_URL to your .env file and restart the Vite server."
          : error instanceof Error && error.message
            ? error.message
            : "Unable to send your request. Please try again."
      );
      setRegistrationStatus("error");
    }
  };

  return (
  <div className="min-h-screen bg-black text-white">
    <Header />
    <main>
      <section className="relative overflow-hidden border-b border-white/10 px-4 pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(176,219,156,0.18),transparent_32%),linear-gradient(180deg,#101510_0%,#000_78%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ opacity: 0.35 }}>
          <GradientASCII
            className="pointer-events-none"
            colors={["#fb923c", "#f97316", "#b0db9c"]}
            cellSize={22}
            density={0.65}
            glyphOpacity={0.55}
            glow={0.15}
            softness={0.65}
            flow={0.25}
            speed={0.45}
            gradientOpacity={0.45}
            grain={0.02}
            mouseInteraction={false}
            clickEffect="none"
          />
        </div>
        <div className="absolute -bottom-36 -left-32 h-80 w-80 rounded-full bg-[#78e0dc]/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl lg:text-center">
          <div className="mx-auto max-w-4xl lg:max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b0db9c] lg:text-base">অচেনা সুখের পাঠশালা</p>
            <h1 aria-label="Build your future with AI & technology." className="bootcamp-hero-title mt-4 font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"><span className="block sm:inline">Build your future with</span>{" "}<span className="block text-[#b0db9c] sm:inline" aria-hidden="true">{typedPhrase}{typedPhrase.length < "AI & technology.".length && <span className="border-r-2 border-[#b0db9c] pr-1" />}</span></h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-gray-200 sm:text-2xl lg:mx-auto lg:max-w-3xl lg:text-3xl">Learn Today. Create with AI. Choose Your Future.</p>
            <div className="mt-8 flex flex-nowrap gap-2 sm:gap-4 lg:justify-center"><a href="#registration" className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#b0db9c] px-2 py-3 text-[11px] font-semibold text-black transition hover:scale-105 hover:bg-white sm:gap-2 sm:px-6 sm:text-base">Register Now <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" /></a><Link to="/donation" className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-white/20 px-2 py-3 text-[11px] font-semibold transition hover:border-[#b0db9c] hover:text-[#b0db9c] sm:gap-2 sm:px-6 sm:text-base">Support the initiative</Link></div>
            <BootcampCountdown />
          </div>
          <BootcampDemoPreview />
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-4">{[["2.5 hrs", "total programme"], ["Class 10–12", "students from all classes welcome"], ["03", "live demonstrations"], ["Free", "registration & certificate"]].map(([value, label]) => <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5"><p className="text-2xl font-bold text-[#b0db9c] sm:text-3xl">{value}</p><p className="mt-1 text-sm text-gray-400">{label}</p></div>)}</div>
        </div>
      </section>

      <section id="programme" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="max-w-3xl"><p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#b0db9c]">Programme overview</p><h2 className="text-3xl font-bold sm:text-5xl">Technology awareness made accessible.</h2><p className="bootcamp-overview-copy mt-5 text-lg leading-8">The goal is not to make every student a software engineer. It is to help students understand a changing world, discover their interests, develop useful skills and make confident decisions about their future.</p></div>
        <div className="mt-10 grid grid-cols-3 gap-2 sm:gap-5">{learningAreas.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-white/10 bg-[#121212] p-3 transition hover:border-[#b0db9c]/40 sm:p-6"><Icon className="h-5 w-5 text-[#b0db9c] sm:h-7 sm:w-7" aria-hidden="true" /><h3 className="mt-3 text-sm font-bold sm:mt-5 sm:text-xl">{title}</h3><p className="mt-2 text-xs leading-5 text-gray-400 sm:mt-3 sm:text-base sm:leading-7">{text}</p></article>)}</div>
        <div className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-[#0b0b0b] p-6 sm:grid-cols-3 sm:p-8"><div className="flex gap-3"><Users className="h-6 w-6 shrink-0 text-[#b0db9c]" aria-hidden="true" /><p className="text-sm leading-6 text-gray-300"><strong className="text-white">Who can join?</strong><br />Students of Class 10, 11 and 12 from Science, Commerce, Arts or Humanities.</p></div><div className="flex gap-3"><BookOpen className="h-6 w-6 shrink-0 text-[#b0db9c]" aria-hidden="true" /><p className="text-sm leading-6 text-gray-300"><strong className="text-white">No experience needed</strong><br />No previous coding or programming knowledge is required.</p></div><div className="flex gap-3"><MapPin className="h-6 w-6 shrink-0 text-[#b0db9c]" aria-hidden="true" /><p className="text-sm leading-6 text-gray-300"><strong className="text-white">Organised by</strong><br />Achena Sukh, a registered NGO working in the Sundarbans.</p></div></div>
      </section>

      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Suspense fallback={<div aria-hidden="true" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{bootcampBentoItems.map((item) => <div key={item.title} className="h-[190px] rounded-2xl border border-white/10 bg-white/[0.04]" />)}</div>}>
            <MagicBento
              items={bootcampBentoItems}
              columns={3}
              rowHeight={220}
              glowColor="#fb923c"
              enableTilt={false}
              textAutoHide={false}
            />
          </Suspense>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0b0b0b] px-4 py-16 sm:py-24"><div className="mx-auto max-w-6xl"><p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#b0db9c]">Live practical demonstrations</p><h2 className="text-3xl font-bold sm:text-5xl">See ideas become useful products.</h2><div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">{demonstrations.map((demo) => <article key={demo.number} className="rounded-2xl border border-white/10 bg-[#121212] p-4 sm:rounded-3xl sm:p-7"><span className="text-3xl font-bold text-[#b0db9c]/50 sm:text-4xl">{demo.number}</span><h3 className="mt-3 text-base font-bold sm:mt-5 sm:text-2xl">{demo.title}</h3><p className="mt-3 text-xs leading-5 text-gray-300 sm:mt-4 sm:text-base sm:leading-7">{demo.text}</p><div className="mt-4 flex gap-2 border-t border-white/10 pt-4 text-xs leading-5 text-gray-400 sm:mt-6 sm:pt-5 sm:text-sm sm:leading-normal"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#b0db9c] sm:h-5 sm:w-5" aria-hidden="true" /><span><strong className="text-white">Outcome:</strong> {demo.outcome}</span></div></article>)}</div></div></section>

      <section className="border-y border-white/10 bg-[#0b0b0b] px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#b0db9c]">Career guidance</p>
            <h2 className="text-3xl font-bold text-[#b0db9c] sm:text-5xl">Explore before you choose.</h2>
            <p className="mt-5 leading-8 text-gray-300">Students will compare interests, strengths, eligibility, fees, entrance exams, learning opportunities and future career options before making decisions.</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">{careerPaths.map(({ title, details }) => <details key={title} className="group rounded-xl border border-white/10 bg-white/[0.03] p-3"><summary className="flex cursor-pointer list-none items-start gap-2 text-sm text-gray-300"><ChevronRight className="mt-0.5 h-5 w-5 shrink-0 text-[#b0db9c] transition-transform group-open:rotate-90" aria-hidden="true" />{title}</summary><p className="ml-7 mt-2 text-sm leading-6 text-gray-400">{details}</p></details>)}</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="bootcamp-benefit-grid grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-4 sm:p-6">
            <Award className="h-7 w-7" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-bold">Every student receives</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-400"><li>Free participation</li><li>Certificate of Participation</li><li>Exposure to live website and app development</li><li>Career and education awareness</li></ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-4 sm:p-6">
            <ShieldCheck className="h-7 w-7" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-bold">Use AI responsibly</h3>
            <p className="mt-4 text-sm leading-6 text-gray-400">Students will learn about fact-checking, privacy protection, copyright and the importance of using AI to support human creativity and productivity.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-4 sm:p-6">
            <GraduationCap className="h-7 w-7" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-bold">Continue learning</h3>
            <p className="mt-4 text-sm leading-6 text-gray-400">Students who want to continue can receive free guidance on programming, AI tools, websites, applications, beginner projects and learning resources.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-4 sm:p-6">
            <Code2 className="h-7 w-7" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-bold">Learn Through Practical Demonstrations</h3>
            <p className="mt-4 text-sm leading-6 text-gray-400">Students will experience live demonstrations of website development, mobile applications, AI tools and modern technologies used in real-world projects.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-4 sm:p-6">
            <Target className="h-7 w-7" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-bold">Explore Future Career Opportunities</h3>
            <p className="mt-4 text-sm leading-6 text-gray-400">Students will gain awareness of emerging career opportunities in Artificial Intelligence, Machine Learning, Software Development, Web Development and App Development.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-4 sm:p-6">
            <Users className="h-7 w-7" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-bold">Free Mentorship and Guidance</h3>
            <p className="mt-4 text-sm leading-6 text-gray-400">Students interested in technology can receive free mentorship, learning guidance and support to explore programming, build beginner-friendly projects and develop their technical skills.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:py-24"><img src="https://res.cloudinary.com/dtbgkad9m/image/upload/v1756218997/Logo2_kuyzqh.png" alt="Achena Sukh logo" className="mx-auto mb-6 h-24 w-24 rounded-full object-cover" /><p className="mx-auto max-w-2xl leading-8 text-gray-300">Registration is completely free. No contribution is required to attend the programme or receive the certificate. Support from well-wishers is entirely optional.</p><Link to="/donation" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#b0db9c] px-7 py-3 font-semibold text-black transition hover:scale-105 hover:bg-white">Support student journeys <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link></section>

      <section id="registration" className="scroll-mt-24 border-t border-white/10 bg-[#0b0b0b] px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#b0db9c]">Registration</p>
          <h2 className="text-3xl font-bold sm:text-5xl">Register for the bootcamp.</h2>
          <p className="mt-4 leading-7 text-gray-300">A parent or guardian should complete or consent to this registration.</p>
          <form
            name="bootcamp-registration"
            onSubmit={handleRegistrationSubmit}
            className="mt-8 grid gap-5 rounded-3xl border border-white/10 bg-[#121212] p-5 sm:grid-cols-2 sm:p-8"
          >
            <p className="hidden">
              <label>Leave this field empty: <input name="bot-field" /></label>
            </p>
            <label className="text-sm font-medium text-gray-200">
              Student name
              <input name="student-name" type="text" autoComplete="name" required className="mt-2 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-[#b0db9c]" />
            </label>
            <label className="text-sm font-medium text-gray-200">
              Class
              <select name="student-class" defaultValue="" required className="mt-2 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-[#b0db9c]">
                <option value="" disabled>Select class</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>
            </label>
            <label className="text-sm font-medium text-gray-200">
              School
              <input name="school" type="text" required className="mt-2 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-[#b0db9c]" />
            </label>
            <label className="text-sm font-medium text-gray-200">
              Academic stream
              <select name="stream" defaultValue="" required className="mt-2 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-[#b0db9c]">
                <option value="" disabled>Select stream</option>
                <option value="Science">Science</option>
                <option value="Commerce">Commerce</option>
                <option value="Arts/Humanities">Arts / Humanities</option>
                <option value="Other">Other</option>
              </select>
            </label>
            <label className="text-sm font-medium text-gray-200">
              Email ID
              <input name="email" type="email" autoComplete="email" required className="mt-2 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-[#b0db9c]" />
            </label>
            <label className="text-sm font-medium text-gray-200">
              Phone number
              <input name="student-phone" type="tel" autoComplete="tel" required className="mt-2 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-[#b0db9c]" />
            </label>
            <label className="text-sm font-medium text-gray-200">
              Interested domain
              <select name="interested-domain" defaultValue="" required className="mt-2 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-[#b0db9c]">
                <option value="">Select a domain</option>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
                <option value="Web development">Web development</option>
                <option value="App development">App development</option>
                <option value="Data science">Data science</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Other">Other</option>
              </select>
            </label>
            <label className="text-sm font-medium text-gray-200">
              Parent / guardian name
              <input name="guardian-name" type="text" autoComplete="name" required className="mt-2 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-[#b0db9c]" />
            </label>
            <label className="text-sm font-medium text-gray-200">
              Parent / guardian phone
              <input name="guardian-phone" type="tel" autoComplete="tel" required className="mt-2 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-[#b0db9c]" />
            </label>
            <label className="flex items-start gap-3 text-sm leading-6 text-gray-300 sm:col-span-2">
              <input name="guardian-consent" type="checkbox" value="yes" required className="mt-1 accent-[#b0db9c]" />
              <span>I confirm that a parent or guardian is aware of and consents to this registration.</span>
            </label>
            <p className="text-sm leading-6 text-gray-400 sm:col-span-2">
              If any information is unknown or unavailable, simply write N/A.
              <br />
              This helps ensure more accurate answers with minimal errors.
            </p>
            <div className="sm:col-span-2">
              <button type="submit" disabled={registrationStatus === "submitting"} className="inline-flex items-center justify-center rounded-full bg-[#b0db9c] px-7 py-3 font-semibold text-black transition hover:scale-105 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60">
                {registrationStatus === "submitting" ? "Submitting..." : "Submit registration"}
              </button>
              {registrationStatus === "success" && (
                <div role="status" className="mt-4 space-y-2 text-sm">
                  <p className="text-[#b0db9c]">Your request has been sent. Please verify your registration.</p>
                  <p className="text-gray-300">
                    Join our group for more updates and details about the event:{" "}
                    <a
                      href="https://chat.whatsapp.com/KAlgVB1gYuo10YNF3g4Z4s?s=cl&p=a&iam=2"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#b0db9c] underline underline-offset-4 hover:text-white"
                    >
                      Join WhatsApp group
                    </a>
                  </p>
                </div>
              )}
              {registrationStatus === "error" && <p role="alert" className="mt-4 text-sm text-red-400">{registrationError || "Unable to send your request. Please try again."}</p>}
            </div>
          </form>
        </div>
      </section>
    </main>
  </div>
  );
};

export default Bootcamp;
