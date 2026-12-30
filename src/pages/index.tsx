import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Sidebar from "./sidebar";
import Head from "next/head";
import { motion, useReducedMotion } from "framer-motion";
import { FaApple, FaCheckCircle, FaGooglePlay } from "react-icons/fa";

interface Tech {
  id: number;
  photoUrl: string;
  tech: string;
}

interface Project {
  id: number;
  logo: string;
  title: string;
  about: string;
  url: string;
  category?: string;
  role?: string;
  technologies?: string[];
  features?: string[];
  screenshots?: string[];
  icon?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
}

const Technologies: Tech[] = [
  { id: 1, photoUrl: "/icons/js.png", tech: "JavaScript" },
  { id: 2, photoUrl: "/icons/react.png", tech: "React" },
  { id: 3, photoUrl: "/icons/css.png", tech: "CSS" },
  { id: 4, photoUrl: "/icons/typescript.png", tech: "TypeScript" },
  { id: 5, photoUrl: "/icons/nextjs.png", tech: "Next.js" },
  { id: 6, photoUrl: "/icons/tailwind.png", tech: "Tailwind CSS" },
  { id: 7, photoUrl: "/icons/github.png", tech: "GitHub" },
  { id: 8, photoUrl: "/icons/html.png", tech: "HTML" },
  { id: 9, photoUrl: "/icons/reactnative.png", tech: "React Native" },
  { id: 10, photoUrl: "/icons/expo.png", tech: "Expo" },
  { id: 11, photoUrl: "/icons/aws.png", tech: "AWS" },
  { id: 12, photoUrl: "/icons/terraform.png", tech: "Terraform" }, // Fixed: was id: 10
  { id: 13, photoUrl: "/icons/promtheus.png", tech: "Prometheus " }, // Fixed: was id: 11
];

const Projects: Project[] = [
  {
    id: 13,
    logo: "/buttascreens/butta.png",
    icon: "/buttascreens/butta.png",
    title: "Butta",
    about: "An AI-powered personal and family healthcare companion bringing health assistance, care services, and healthcare management into one mobile app.",
    url: "#butta-health",
    category: "Mobile Application · Healthcare · AI",
    role: "Mobile App Engineer",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.buttahealth.app&pcampaignid=web_share",
    technologies: ["React Native", "Expo", "TypeScript", "Expo Router", "REST APIs", "RevenueCat", "React Hooks", "Context API"],
    features: [
      "AI-powered health assistant with voice interaction",
      "Personal and family healthcare management",
      "Healthcare journey tracking and marketplace",
      "Care service access and premium billing",
      "Secure authentication, accounts, and backend API integration",
    ],
    screenshots: [
      "Butta_App_Store_Screenshot_01_1179x2556.png",
      "Butta_App_Store_Screenshot_02_1179x2556.png",
      "Butta_App_Store_Screenshot_03_1179x2556.png",
      "Butta_App_Store_Screenshot_04_1179x2556.png",
      "Butta_App_Store_Screenshot_05_1179x2556.png",
      "Butta_App_Store_Screenshot_08_1179x2556.png",
    ].map((name) => `/buttascreens/${name}`),
  },
  {
    id: 1, // Fixed: was 8
    logo: "/logo/truemind.png",
    about: "Talentflow is Trueminds Innovation's unified internal LMS designed to support 50+ interns across six disciplines: PM, UI/UX, Frontend, Backend, Graphic Design and Social Media.",
    title: "TalentFlow",
    url: "https://talentflow-eight-weld.vercel.app/",
  },
  {
    id: 2, // Fixed: was 10
    logo: "/logo/throughmylens.png",
    about: "A modern photography booking platform with Google Calendar integration, Stripe payments, and automated email workflows for a seamless client experience.",
    title: "ThroughMyLens",
    url: "https://www.throughmylens.uk/",
  },
  {
    id: 3, // Fixed: was 10
    logo: "/logo/north.png",
    about: "A professional real estate platform built to showcase residential and commercial properties while providing clients with a seamless way to explore listings, view detailed property information, compare available options, and make enquiries. The platform combines a modern user experience with clear property presentation to help real estate businesses attract potential buyers, renters, and investors.",
    title: "North&co", // Fixed: was "Noth&co"
    url: "https://nort-oc.vercel.app/",
  },
  {
    id: 4, // Fixed: was 6
    logo: "/logo/exorai.png",
about: "A modern logistics and freight platform connecting businesses to reliable global transportation solutions, with services spanning air freight, ocean shipping, road freight, secure warehousing, cargo handling, storage, and distribution.",
    title: "EXORIA logistics ",
    url: "https://exoria-five.vercel.app/",
  },
  {
    id: 5, // Fixed: was 0
    logo: "/logo/smarthire.jpg",
    about: "SaaS tool that helps job seekers create ATS-optimized resumes and cover letters with AI-assisted rewriting and customizable templates.",
    title: "SmartHire",
    url: "https://smart-hire-ashy.vercel.app/",
  },
  {
    id: 6, // Fixed: was 11
    logo: "/logo/autovault.png",
    about: "A comprehensive automotive platform that provides customers with a seamless way to browse, compare, buy, hire, and finance vehicles. The website features an extensive car listing system with detailed specifications, pricing, high-quality imagery, and flexible search and filtering options, making it easy for users to find vehicles that match their needs. With dedicated purchasing, vehicle hire, financing, and enquiry features, the platform serves as a complete digital showroom for automotive businesses looking to showcase their inventory, attract customers, and simplify the car-buying experience.",
    title: "AutoVault", // Fixed: was "Noth&co"
    url: "https://auto-mobilz.vercel.app/",
  },
  {
    id: 7, // Fixed: was 2
    logo: "/logo/image.png",
    about: "Website for an eco-conscious organization dedicated to sustainable waste management, recycling, and green practices.",
    title: "Greenville",
    url: "https://greenvilles.vercel.app/",
  },
  {
    id: 8, // Fixed: was 3
    logo: "/logo/blacksfit.png",
    about: "A fully responsive, production e-commerce platform for a growing fashion brand — optimized for performance and currently live.",
    title: "BlacksFit",
    url: "https://www.blacksfit.com/",
  },
  {
    id: 9, // Fixed: was 4
    logo: "/logo/laundry.png",
    about: "Smart laundry service platform with scheduling calendar, subscription plans, and an auto-responder for instant customer support.",
    title: "CleanEase",
    url: "https://clean-ease-orcin.vercel.app/",
  },
  {
    id: 10, // Fixed: was 5
    logo: "/logo/nisha.png",
    about: "A visually striking photography portfolio and booking landing page built with Vite, React, and Tailwind CSS.",
    title: "Nisha Pics",
    url: "https://nisha-pics.vercel.app/",
  },
  {
    id: 11, // Fixed: was 6
    logo: "/logo/thetechgirl.png",
    about: "Portfolio site for a product designer — clean layout, strong visual hierarchy, and end-to-end case studies.",
    title: "TheTechGirl",
    url: "https://azeez-adebola.vercel.app/",
  },
 {
    id: 12, // Fixed: was 1
    logo: "/logo/logo.png",
    about: "A platform that connects skilled workers with those in need of reliable services, ensuring a trusted hiring process and better service delivery.",
    title: "SkillHub",
    url: "https://skill-hub-yk14.vercel.app/",
  },
];

const CARDS_PER_PAGE = 3;

export default function Home() {
  const shouldReduceMotion = useReducedMotion();
  const [isDownloading, setIsDownloading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(Projects.length / CARDS_PER_PAGE);
  const paginatedProjects = Projects.slice(
    (currentPage - 1) * CARDS_PER_PAGE,
    currentPage * CARDS_PER_PAGE
  );

  const handleDownload = () => {
    setIsDownloading(true);
    window.open(
      "https://drive.google.com/file/d/1yBAXpIh_CzP1GYHXtxD7jsM6jvMLjulH/view?usp=sharing",
      "_blank"
    );
    setTimeout(() => setIsDownloading(false), 1000);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    document.getElementById("hm-projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Head>
        <title>SHITTU QUDUS — Frontend & Mobile Developer</title>
        <meta name="description" content="Portfolio of Shittu Qudus, Frontend Developer and Mobile App Developer." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="sidebar-comp">
        <Sidebar />
      </div>

      {/* ── Hero ── */}
      <section className="hm-hero">
        <motion.div
          className="hm-hero-inner"
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.12, delayChildren: 0.15 } },
          }}
        >
          <motion.span
            className="hm-badge"
            variants={{ hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: "easeOut" }}
          > SOFTWARE ENGINEER</motion.span>
          <motion.h1
            className="hm-hero-name"
            variants={{ hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I&apos;m<br />
            <span className="hm-hero-highlight">SHITTU QUDUS.</span>
          </motion.h1>
          <motion.p
            className="hm-hero-sub"
            variants={{ hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: "easeOut" }}
          >
            I turn ideas into fast, accessible, and beautifully crafted digital
            experiences — for the web and for your pocket. Over the years my
            role has extended beyond coding to cross-team collaboration,
            feature definition, and shipping apps people love.
          </motion.p>
          <motion.div
            className="hm-hero-actions"
            variants={{ hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: "easeOut" }}
          >
            <button className="hm-btn-primary" onClick={handleDownload} disabled={isDownloading}>
              {isDownloading ? "Opening…" : "Download Résumé ↓"}
            </button>
            <Link href="/contact" className="hm-btn-ghost">
              Get in touch →
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Tech Ticker ── */}
      <section className="hm-ticker-wrap">
        <div className="hm-ticker-label">
          <span>Stack</span>
        </div>
        <div className="hm-ticker">
          <div className="hm-ticker-track">
            {[...Technologies, ...Technologies].map((t, i) => (
              <div className="hm-ticker-item" key={i}>
                <span className="hm-ticker-icon">
                  <Image src={t.photoUrl} alt={t.tech} width={28} height={28} />
                </span>
                <span className="hm-ticker-name">{t.tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section className="hm-projects" id="hm-projects">
        <div className="hm-projects-header">
          <h2 className="hm-projects-title">Selected Work</h2>
          <span className="hm-projects-count">{Projects.length} projects</span>
        </div>

        {/* Desktop grid — all cards */}
        <div className="hm-grid hm-grid-desktop">
          {Projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>

        {/* Mobile — paginated */}
        <div className="hm-grid hm-grid-mobile">
          {paginatedProjects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>

        {/* Pagination — mobile only */}
        <div className="hm-pagination">
          <button
            className="hm-page-btn"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous"
          >
            ←
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`hm-page-btn${currentPage === page ? " hm-page-active" : ""}`}
              onClick={() => goToPage(page)}
              aria-label={`Page ${page}`}
            >
              {page}
            </button>
          ))}
          <button
            className="hm-page-btn"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next"
          >
            →
          </button>
        </div>
      </section>

      <style>{`
        /* ══ Hero ══════════════════════════════════════════════════════════ */
        .hm-hero {
          min-height: 88vh;
          display: flex;
          align-items: center;
          padding: 0 2rem;
        }
        .hm-hero-inner {
          max-width: 680px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1.4rem;
        }
        .hm-badge {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          border: 1.5px solid rgba(255,255,255,0.25);
          border-radius: 999px;
          padding: 0.28rem 0.9rem;
          color: rgba(255,255,255,0.55);
          width: fit-content;
        }
        .hm-hero-name {
          font-size: clamp(2.8rem, 7vw, 5rem);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.03em;
          color: #fff;
          margin: 0;
        }
        .hm-hero-highlight {
          color: rgba(255,255,255,0.45);
        }
        .hm-hero-sub {
          font-size: 1rem;
          line-height: 1.8;
          color: rgba(255,255,255,0.55);
          max-width: 520px;
          margin: 0;
        }
        .hm-hero-actions {
          display: flex;
          gap: 0.9rem;
          flex-wrap: wrap;
          margin-top: 0.4rem;
        }
        .hm-btn-primary {
          padding: 0.7rem 1.4rem;
          background: #fff;
          color: #000;
          font-size: 0.9rem;
          font-weight: 700;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
          font-family: inherit;
        }
        .hm-btn-primary:hover:not(:disabled) {
          opacity: 0.85;
          transform: translateY(-1px);
        }
        .hm-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
        .hm-btn-ghost {
          padding: 0.7rem 1.4rem;
          background: transparent;
          color: rgba(255,255,255,0.75);
          font-size: 0.9rem;
          font-weight: 600;
          border: 1.5px solid rgba(255,255,255,0.2);
          border-radius: 10px;
          cursor: pointer;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s;
          font-family: inherit;
          display: inline-flex;
          align-items: center;
        }
        .hm-btn-ghost:hover {
          border-color: rgba(255,255,255,0.5);
          color: #fff;
        }

        /* ══ Ticker ════════════════════════════════════════════════════════ */
        .hm-ticker-wrap {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          border-top: 1px solid rgba(255,255,255,0.08);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: 1rem 2rem;
          overflow: hidden;
        }
        .hm-ticker-label span {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          white-space: nowrap;
        }
        .hm-ticker {
          flex: 1;
          overflow: hidden;
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
        }
        .hm-ticker-track {
          display: flex;
          gap: 2.5rem;
          width: max-content;
          animation: hm-scroll 30s linear infinite;
        }
        .hm-ticker-track:hover { animation-play-state: paused; }
        @keyframes hm-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .hm-ticker-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          white-space: nowrap;
        }
        .hm-ticker-icon { display: flex; align-items: center; width: 28px; height: 28px; }
        .hm-ticker-icon img { object-fit: contain; }
        .hm-ticker-icon img { transition: transform 220ms ease, filter 220ms ease; }
        .hm-ticker-item:hover .hm-ticker-icon img {
          transform: translateY(-2px) scale(1.12);
          filter: drop-shadow(0 0 6px rgba(178,146,255,0.55));
        }
        .hm-ticker-name {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.55);
          font-weight: 500;
        }

        /* ══ Projects ══════════════════════════════════════════════════════ */
        .hm-projects {
          padding: 4rem 2rem 5rem;
          max-width: 1100px;
          margin: 0 auto;
        }
        .hm-projects-header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 2rem;
        }
        .hm-projects-title {
          font-size: 1.6rem;
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.02em;
        }
        .hm-projects-count {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.35);
          font-weight: 500;
          letter-spacing: 0.05em;
        }

        /* ══ Grid ══════════════════════════════════════════════════════════ */
        .hm-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        .hm-grid-mobile { display: none; }

        /* ══ Card ══════════════════════════════════════════════════════════ */
        .hm-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 14px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: border-color 0.2s, transform 0.2s;
        }
        .hm-card:hover {
          border-color: rgba(255,255,255,0.22);
        }
        .hm-card-img {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          background: rgba(255,255,255,0.06);
          overflow: hidden;
        }
        .hm-card-img img {
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .hm-card:hover .hm-card-img img { transform: scale(1.045); }
        .hm-card-body {
          padding: 1rem 1.1rem 1.2rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex: 1;
        }
        .hm-card-title {
          font-size: 0.95rem;
          font-weight: 700;
          margin: 0;
        }
        .hm-card-title a {
          color: #fff;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          transition: opacity 0.2s;
        }
        .hm-card-title a:hover { opacity: 0.7; }
        .hm-card-title a::after {
          content: "↗";
          font-size: 0.8rem;
          opacity: 0.5;
        }
        .hm-card-desc {
          font-size: 0.82rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.5);
          margin: 0;
        }

        .hm-card-featured {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: 1.5rem;
          padding: 1.5rem;
          background: linear-gradient(135deg, rgba(178,146,255,0.09), rgba(255,255,255,0.035) 55%);
          border-color: rgba(178,146,255,0.24);
          font-family: "Avenir Next", Avenir, "Segoe UI", sans-serif;
        }
        .hm-featured-copy { min-width: 0; }
        .hm-featured-brand { display: flex; align-items: center; gap: 0.85rem; }
        .hm-featured-icon { flex: 0 0 auto; width: 58px; height: 58px; border-radius: 15px; object-fit: cover; box-shadow: 0 5px 20px rgba(0,0,0,0.25); }
        .hm-featured-title span { color: rgba(255,255,255,0.55); font-weight: 500; }
        .hm-featured-heading { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; }
        .hm-featured-category { color: #b292ff; font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 700; }
        .hm-featured-title { margin: 0.4rem 0 0; color: white; font-size: clamp(1.5rem, 3vw, 2rem); letter-spacing: -0.03em; }
        .hm-featured-role { margin: 0.25rem 0 0; color: rgba(255,255,255,0.62); font-size: 0.9rem; }
        .hm-live-badge { flex: 0 0 auto; display: inline-flex; align-items: center; gap: 0.5rem; border: 1px solid rgba(80,227,194,0.24); border-radius: 999px; padding: 0.42rem 0.7rem; background: rgba(80,227,194,0.07); color: #b8f1e3; font-size: 0.7rem; font-weight: 600; letter-spacing: 0.01em; white-space: nowrap; }
        .hm-live-badge svg { color: #50e3c2; font-size: 0.78rem; }
        .hm-featured-desc { color: rgba(255,255,255,0.58); font-size: 0.86rem; line-height: 1.7; margin: 1rem 0; }
        .hm-featured-label { color: white; font-size: 0.76rem; margin: 1rem 0 0.5rem; }
        .hm-featured-features { display: flex; flex-direction: column; align-items: stretch; gap: 0.55rem; list-style: none; padding: 0; margin: 0; }
        .hm-featured-features li { display: flex; align-items: flex-start; justify-content: flex-start; gap: 0.6rem; color: rgba(255,255,255,0.68); font-size: 0.82rem; line-height: 1.55; }
        .hm-featured-check { flex: 0 0 auto; margin-top: 0.2rem; color: #b292ff; font-size: 0.8rem; }
        .hm-tech-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; }
        .hm-tech-tags span { border: 1px solid rgba(255,255,255,0.12); border-radius: 999px; padding: 0.25rem 0.55rem; color: rgba(255,255,255,0.7); font-size: 0.68rem; }
        .hm-store-links { display: flex; flex-wrap: wrap; gap: 0.55rem; margin-top: 1.1rem; }
        .hm-store-button { min-height: 38px; display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; padding: 0.5rem 0.75rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.08); color: white; font: inherit; font-size: 0.76rem; text-decoration: none; }
        .hm-store-button small { color: rgba(255,255,255,0.45); font-size: 0.62rem; }
        .hm-store-button:disabled { cursor: not-allowed; opacity: 0.78; }
        .hm-store-pending { background: rgba(255,255,255,0.035); color: rgba(255,255,255,0.72); }
        .hm-store-pending small { color: #d5c5ff; }
        .hm-featured-gallery { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-content: center; gap: 0.55rem; }
        .hm-featured-gallery::-webkit-scrollbar { height: 4px; }
        .hm-featured-gallery::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }
        .hm-featured-shot { position: relative; aspect-ratio: 1179 / 2556; overflow: hidden; border-radius: 8px; background: rgba(255,255,255,0.06); box-shadow: 0 8px 24px rgba(0,0,0,0.25); }
        .hm-featured-shot img { object-fit: cover; }

        /* ══ Pagination ════════════════════════════════════════════════════ */
        .hm-pagination { display: none; }

        /* ══ Responsive ════════════════════════════════════════════════════ */
        @media (max-width: 900px) {
          .hm-grid-desktop { grid-template-columns: repeat(2, 1fr); }
          .hm-card-featured { grid-template-columns: 1fr; }
          .hm-featured-gallery { grid-template-columns: repeat(6, minmax(0, 1fr)); }
        }

        @media (max-width: 640px) {
          .hm-hero { min-height: 92vh; padding: 2rem 1.2rem; }
          .hm-ticker-wrap { padding: 0.9rem 1.2rem; }
          .hm-projects { padding: 3rem 1.2rem 4rem; }
          .hm-card-featured { padding: 1.1rem; }
          .hm-featured-heading { flex-direction: column; }
          .hm-featured-gallery { grid-template-columns: repeat(6, 92px); overflow-x: auto; padding: 0.2rem 0 0.55rem; gap: 0.55rem; }
          .hm-featured-shot { border-radius: 7px; }

          /* Switch to paginated on mobile */
          .hm-grid-desktop { display: none; }
          .hm-grid-mobile {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          /* Pagination */
          .hm-pagination {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 0.5rem;
            margin-top: 1.75rem;
            flex-wrap: wrap;
          }
          .hm-page-btn {
            background: transparent;
            border: 1.5px solid rgba(255,255,255,0.2);
            color: rgba(255,255,255,0.65);
            border-radius: 8px;
            padding: 0.4rem 0.8rem;
            font-size: 0.88rem;
            cursor: pointer;
            transition: background 0.2s, color 0.2s, border-color 0.2s;
            font-family: inherit;
          }
          .hm-page-btn:disabled { opacity: 0.25; cursor: not-allowed; }
          .hm-page-btn:not(:disabled):hover {
            border-color: rgba(255,255,255,0.5);
            color: #fff;
          }
          .hm-page-active {
            background: #fff !important;
            color: #000 !important;
            font-weight: 700;
            border-color: #fff !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hm-ticker-track { animation: none; }
          .hm-card-img img { transition: none; }
        }
      `}</style>
    </>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const shouldReduceMotion = useReducedMotion();
  const reveal = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.14 },
    transition: { duration: shouldReduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] as const },
    whileHover: shouldReduceMotion ? undefined : { y: -5, transition: { duration: 0.22, ease: "easeOut" } },
  };

  if (project.screenshots) {
    return (
      <motion.article className="hm-card hm-card-featured" id="butta-health" {...reveal}>
        <div className="hm-featured-copy">
          <div className="hm-featured-heading">
            <div>
              <div className="hm-featured-brand">
                {project.icon && <Image className="hm-featured-icon" src={project.icon} alt="Butta app icon" width={58} height={58} />}
                <div>
                  <span className="hm-featured-category">{project.category}</span>
                  <h3 className="hm-featured-title">{project.title}<span> Health</span></h3>
                </div>
              </div>
              <p className="hm-featured-role">Role: {project.role}</p>
            </div>
            <span className="hm-live-badge"><FaGooglePlay aria-hidden="true" /> Live on Google Play</span>
          </div>
          <p className="hm-featured-desc">{project.about}</p>
          <h4 className="hm-featured-label">What I worked with</h4>
          <ul className="hm-featured-features">
            {project.features?.map((feature) => (
              <li key={feature}>
                <FaCheckCircle className="hm-featured-check" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <h4 className="hm-featured-label">Technology</h4>
          <div className="hm-tech-tags">
            {project.technologies?.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="hm-store-links" aria-label="App download links">
            {project.appStoreUrl ? (
              <a className="hm-store-button" href={project.appStoreUrl} target="_blank" rel="noopener noreferrer"><FaApple aria-hidden="true" /> App Store</a>
            ) : (
              <button className="hm-store-button hm-store-pending" type="button" disabled title="The Apple App Store listing is under review"><FaApple aria-hidden="true" /> App Store <small>Under review</small></button>
            )}
            {project.playStoreUrl ? (
              <a className="hm-store-button" href={project.playStoreUrl} target="_blank" rel="noopener noreferrer"><FaGooglePlay aria-hidden="true" /> Google Play</a>
            ) : (
              <button className="hm-store-button" type="button" disabled title="Google Play URL not provided"><FaGooglePlay aria-hidden="true" /> Google Play <small>link needed</small></button>
            )}
          </div>
        </div>
        <div className="hm-featured-gallery" aria-label="Butta Health app screenshots">
          {project.screenshots.map((screenshot, index) => (
            <div className="hm-featured-shot" key={screenshot}>
              <Image src={screenshot} alt={`Butta Health app screen ${index + 1}`} fill sizes="(max-width: 640px) 34vw, (max-width: 900px) 20vw, 150px" />
            </div>
          ))}
        </div>
      </motion.article>
    );
  }

  return (
    <motion.div className="hm-card" {...reveal}>
      <div className="hm-card-img">
        <Image
          src={project.logo}
          alt={`${project.title} preview`}
          fill
          style={{ objectFit: "cover" }}
          sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
        />
      </div>
      <div className="hm-card-body">
        <h3 className="hm-card-title">
          <Link href={project.url} target="_blank" rel="noopener noreferrer">
            {project.title}
          </Link>
        </h3>
        <p className="hm-card-desc">{project.about}</p>
      </div>
    </motion.div>
  );
}
