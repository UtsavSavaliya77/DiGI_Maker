"use client";
import { useEffect, useState } from "react";
import { motion} from "framer-motion";
import { Globe, Smartphone, PenTool, BarChart3, Handshake, ShieldCheck, Menu, X, CheckCircle2, Star } from 'lucide-react';
import { FaYoutube, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";


export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const features = [
    {
      title: "Custom Website Builder",
      desc: "Drag-and-drop storefront builder with 50+ premium templates. Mobile-first, SEO-optimized out of the box.",
      icon: <Globe className="text-blue-400" size={28} />,
      tag: "NEW",
      tagColor: "bg-emerald-500/10 text-emerald-500"
    },
    {
      title: "Social Media Management",
      desc: "Full-service Instagram, Facebook, YouTube & LinkedIn management. Daily posts, reels, stories — created by our team.",
      icon: <Smartphone className="text-purple-400" size={28} />,
      tag: "MOST POPULAR",
      tagColor: "bg-orange-500/10 text-orange-500"
    },
    {
      title: "Content Creation Studio",
      desc: "Professional copywriting, product photography direction, and video scripting — all handled for your brand.",
      icon: <PenTool className="text-yellow-400" size={28} />,
    },
    {
      title: "Analytics Dashboard",
      desc: "Real-time sales data, social metrics, visitor behavior and commission reports — all in one clean dashboard.",
      icon: <BarChart3 className="text-pink-400" size={28} />,
      tag: "PRO",
      tagColor: "bg-purple-500/10 text-purple-500"
    },
    {
      title: "Commission-Only Model",
      desc: "Zero upfront cost. Zero monthly fees. We earn only when you earn — fully aligned incentives, always.",
      icon: <Handshake className="text-orange-300" size={28} />,
      tag: "UNIQUE",
      tagColor: "bg-emerald-500/10 text-emerald-500"
    },
    {
      title: "Seller Protection & Support",
      desc: "Dispute resolution, fraud prevention, and 24/7 dedicated seller support. Your business is always protected.",
      icon: <ShieldCheck className="text-blue-500" size={28} />,
    }
  ];

  const reviews = [
    {
      initials: "RP",
      name: "Riya Patel",
      role: "Handmade Jewellery Seller, Surat",
      quote: "I had no idea how to run social media. DigiMaker's team took over and within 3 months my Instagram went from 200 to 18,000 followers. My sales tripled.",
      color: "bg-blue-600"
    },
    {
      initials: "MV",
      name: "Mehul Vasoya",
      role: "Organic Food Brand, Rajkot",
      quote: "The website they built for me looks more professional than anything I could have done. And paying only commission means I started with zero risk.",
      color: "bg-red-500"
    },
    {
      initials: "SK",
      name: "Sonali Kapoor",
      role: "Fashion Designer, Ahmedabad",
      quote: "I was skeptical about the commission model. But when I saw how much effort their team put into my content — I realized it's the best partnership I could ask for.",
      color: "bg-cyan-500"
    }
  ];

  const footerLinks = {
    platform: ["Website Builder", "Social Management", "Content Studio", "Analytics", "Seller Dashboard"],
    company: ["About DiGiMaker", "How It Works", "Careers", "Press Kit", "Blog"],
    support: ["Help Center", "Seller Community", "Contact Us", "Privacy Policy", "Terms of Service"]
  };
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const benefits = [
    { label: "₹0 to start", desc: "No setup fee, no monthly charge, ever" },
    { label: "15% flat commission", desc: "We take 15%, you keep 85% of every sale" },
    { label: "Tier rewards", desc: "Grow past ₹5L/month and commission drops to 10%" },
    { label: "Weekly payouts", desc: "Direct bank transfers every Friday" },
  ];

  return (

    <main className="text-white overflow-x-hidden">

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-screen overflow-hidden bg-black/50">

        {/* GRID BACKGROUND */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:60px_60px]" />

        {/* GLOW */}
        <div className="hero-mesh">
          <div className="mesh-blob blob1"></div>
          <div className="mesh-blob blob2"></div>
          <div className="mesh-blob blob3"></div>
        </div>
        {/* NAVBAR */}
        <header
          className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 md:px-10 py-6 flex justify-between items-center ${scrolled
            ? "bg-[#0b0f1a]/100 backdrop-blur-md"
            : "bg-transparent"
            }`}
        >
          {/* LOGO */}
          <h1 className="text-2xl font-black tracking-tighter text-white">
            Digi<span className="text-orange-500">Maker</span>
          </h1>

          {/* DESKTOP MENU (from lg+) */}
          <nav className="hidden lg:flex gap-8 text-gray-300">
            <a href="#">How It Works</a>
            <a href="#">Features</a>
            <a href="#">Commission</a>
            <a href="#">Marketplace</a>
          </nav>

          {/* RIGHT BUTTONS (from lg+) */}
          <div className="hidden lg:flex gap-4">
            <button className="px-4 py-2 border border-gray-500 rounded-full">
              Sign In
            </button>
            <button className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500">
              Get Started Free
            </button>
          </div>

          {/* MOBILE MENU BUTTON (md + below) */}
          <button
            className="lg:hidden z-30"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </header>

        {/* MOBILE MENU OVERLAY */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-10"
            onClick={() => setIsOpen(false)}
          />
        )}

        {/* MOBILE MENU PANEL */}
        <div
          className={`fixed top-0 right-0 h-full w-[75%] max-w-sm bg-[#0b0f1a] border-l border-gray-800 z-20 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"
            }`}
        >
          <div className="flex flex-col p-6 gap-6 mt-16 text-lg">
            <a href="#" onClick={() => setIsOpen(false)}>How It Works</a>
            <a href="#" onClick={() => setIsOpen(false)}>Features</a>
            <a href="#" onClick={() => setIsOpen(false)}>Commission</a>
            <a href="#" onClick={() => setIsOpen(false)}>Marketplace</a>

            <hr className="border-gray-700" />

            <button className="px-4 py-3 border border-gray-500 rounded-full">
              Sign In
            </button>

            <button className="px-4 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500">
              Get Started Free
            </button>
          </div>
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 text-center mt-32 px-6 mb-20">

          <div className="inline-block px-5 py-2 rounded-full border border-blue-500 text-sm text-blue-400 mb-6">
            ● Now live · 2,800+ sellers already growing
          </div>

          <h1 className="text-4xl md:text-8xl font-extrabold leading-tight">
            Build. Sell. Grow.
          </h1>

          <h2 className="text-4xl md:text-8xl font-extrabold mt-4 gradient-text">
            We Handle the Rest.
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-gray-400 text-lg">
            DigiMaker is the all-in-one marketplace where you launch your online
            store, and we manage your social media & content — all on a simple
            commission model. No upfront cost, ever.
          </p>

          <div className="mt-10 flex justify-center gap-6 flex-wrap">
            <button className="group/btn relative px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] active:scale-95">
              <span className="text-white font-bold text-lg">🚀 Start Selling Free</span>
            </button>
            <button className="px-8 py-3 bg-transparent border border-white/10 rounded-full text-white font-bold text-lg transition-all duration-300 hover:bg-white/10 hover:border-white/20">
              ▶ Watch 2-min Demo
            </button>
          </div>

          {/* SCROLL INDICATOR */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 0.5, y: [-20, 10] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="mt-20 flex flex-col items-center text-gray-400"
          >
            <div className="h-10 w-[1.5px] bg-gray-500 mb-2"></div>
          </motion.div>
          <p className="text-sm">Scroll to explore</p>
        </div>
      </section>

      {/* ================= STATS CAROUSEL ================= */}
      <section className="bg-[#0b0f1a] overflow-hidden border-y border-gray-800">
        <div className="stats-bar">
          <div className="stats-bar-inner">
            <div className="stat-item">
              <div className="stat-icon blue">🧑‍💼</div>
              <div>
                <div className="stat-label">Active Sellers</div>
                <div className="stat-value">2847</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon teal">📦</div>
              <div>
                <div className="stat-label">Products Listed</div>
                <div className="stat-value">18500</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon coral">📱</div>
              <div>
                <div className="stat-label">Social Posts Managed</div>
                <div className="stat-value">94200</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon violet">💰</div>
              <div>
                <div className="stat-label">Revenue Generated</div>
                <div className="stat-value">₹4200000</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon blue">🌐</div>
              <div>
                <div className="stat-label">Websites Built</div>
                <div className="stat-value">1340</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon teal">⭐</div>
              <div>
                <div className="stat-label">Avg Seller Rating</div>
                <div className="stat-value">4.9 / 5</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon blue">🧑‍💼</div>
              <div><div className="stat-label">Active Sellers</div><div className="stat-value">2,847</div></div>
            </div>
            <div className="stat-item">
              <div className="stat-icon teal">📦</div>
              <div><div className="stat-label">Products Listed</div><div className="stat-value">18,500+</div></div>
            </div>
            <div className="stat-item">
              <div className="stat-icon coral">📱</div>
              <div><div className="stat-label">Social Posts Managed</div><div className="stat-value">94,200+</div></div>
            </div>
            <div className="stat-item">
              <div className="stat-icon violet">💰</div>
              <div><div className="stat-label">Revenue Generated</div><div className="stat-value">₹4.2M+</div></div>
            </div>
            <div className="stat-item">
              <div className="stat-icon blue">🌐</div>
              <div><div className="stat-label">Websites Built</div><div className="stat-value">1,340+</div></div>
            </div>
            <div className="stat-item">
              <div className="stat-icon teal">⭐</div>
              <div><div className="stat-label">Avg Seller Rating</div><div className="stat-value">4.9 / 5</div></div>
            </div>
          </div>
        </div>
      </section>


      <section className="pt-30 px-6 pb-30 text-center bg-[#07080C]">

        {/* TOP LABEL */}
        <p className="text-blue-400 tracking-widest text-sm mb-4">
          SIMPLE PROCESS
        </p>

        {/* HEADING */}
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Up & selling in 3 steps
        </h2>

        {/* SUBTEXT */}
        <p className="mt-6 max-w-2xl mx-auto text-gray-400">
          No tech skills needed. No upfront investment. Just your products and
          ambition — we do the rest.
        </p>

        {/* CARDS */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">

          {[
            {
              title: "Register & Build",
              desc: "Sign up in under 2 minutes. Our drag-and-drop builder creates your fully branded storefront. No coding, no designers needed — just your vision.",
              icon: "🏗️",
              number: "01",
            },
            {
              title: "We Grow Your Brand",
              desc: "Our expert team takes over your Instagram, Facebook, YouTube & more. We create content, schedule posts, run ads and grow your following — daily.",
              icon: "📣",
              number: "02",
            },
            {
              title: "Earn & Scale",
              desc: "You earn from every sale. We take a small commission only when you earn. The more you grow, the better our split gets. Pure performance-based growth.",
              icon: "💸",
              number: "03",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative rounded-2xl p-[1px] transition-all duration-500"
            >
              {/* GRADIENT BORDER (VISIBLE ON HOVER) */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 blur-sm transition duration-500"></div>
              {/* CARD */}
              <div className="relative rounded-2xl bg-[#141720] p-8 h-full border border-gray-800 
                  transition-all duration-500
                  group-hover:bg-gradient-to-br group-hover:from-[#111827] group-hover:to-[#1f2937]
                  group-hover:scale-105
                ">
                {/* BIG NUMBER */}
                <span className="absolute top-2 right-6 text-7xl font-extrabold text-white/5 group-hover:text-white/10 transition card-font">
                  {item.number}
                </span>
                {/* ICON */}
                <div className="w-12 h-12 flex items-center justify-center rounded-lg 
                  bg-gradient-to-r from-purple-500 to-blue-500 text-xl mb-6
                  group-hover:scale-110 transition
                ">
                  {item.icon}
                </div>
                {/* TITLE */}
                <h3 className="text-xl font-semibold mb-3 group-hover:text-white text-left">
                  {item.title}
                </h3>
                {/* DESC */}
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 text-left">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="w-full mx-auto p-8 sm:p-12 md:p-16 lg:p-20 grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-start lg:items-center bg-[#0E1018]">
        <div className="space-y-8">
          <span className="text-blue-500 font-bold tracking-widest text-xs uppercase">
            Everything Included
          </span>
          <h2 className="text-3xl md:text-6xl font-extrabold tracking-tight">
            One platform.<br />
            <span className="text-white/90">Infinite possibilities.</span>
          </h2>
          <p className="text-gray-400 text-md max-w-full sm:max-w-md leading-relaxed">
            From your first product listing to managing 10,000 daily orders —
            DigiMaker scales with you at every stage.
          </p>
          <button className="group/btn relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] active:scale-95">
            <span className="text-white font-bold text-lg">Explore All Features</span>
          </button>
        </div>

        {/* Right Content (Stats Card) */}
        <div className="relative w-full overflow-hidden min-w-0">
          {/* Background Glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 blur-3xl rounded-full" />

          <div className="relative bg-[#161923] border border-white/5 rounded-[2.5rem] p-8 sm:p-10 backdrop-blur-sm w-full min-w-0">
            <div className="text-xs text-gray-500 mb-6 sm:mb-10">
              Platform Performance — Last 30 days
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-0 sm:gap-x-6">
              {/* Stat 1 */}
              <div className="bg-[#141720] backdrop-blur-md border border-white/1 rounded-2xl p-4 min-w-0">
                <p className="text-xs text-gray-500 mb-2">Avg Revenue/Seller</p>
                <p className="text-2xl sm:text-3xl font-bold text-emerald-400 card-font">
                  ₹48,200
                </p>
                <p className="text-[10px] text-emerald-500 mt-1">↑ 34% vs last month</p>
              </div>

              {/* Stat 2 */}
              <div className="bg-[#141720] backdrop-blur-md border border-white/1 rounded-2xl p-4 min-w-0">
                <p className="text-xs text-gray-500 mb-2">Social Reach</p>
                <p className="text-2xl sm:text-3xl font-bold text-blue-400 card-font">2.4M</p>
                <p className="text-[10px] text-blue-500 mt-1">↑ 61% reach growth</p>
              </div>

              {/* Stat 3 */}
              <div className="bg-[#141720] backdrop-blur-md border border-white/1 rounded-2xl p-4 min-w-0">
                <p className="text-xs text-gray-500 mb-2">New Sellers</p>
                <p className="text-2xl sm:text-3xl font-bold text-orange-500 card-font">+284</p>
                <p className="text-[10px] text-orange-600/70 mt-1">This month alone</p>
              </div>

              {/* Stat 4 */}
              <div className="bg-[#141720] backdrop-blur-md border border-white/1 rounded-2xl p-4 min-w-0">
                <p className="text-xs text-gray-500 mb-2">Commission Split</p>
                <p className="text-2xl sm:text-3xl font-bold text-indigo-300 card-font">85/15</p>
                <p className="text-[10px] text-indigo-400 mt-1">You keep 85%</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#0E1018] pt-5 pb-30 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, index) => (
              <div
                key={index}
                className="group relative bg-[#161923] border border-[rgba(255,255,255,0.07)] p-8 rounded-3xl transition-all duration-300 hover:bg-[#16161D] overflow-hidden"
              >
                {/* Icon Container */}
                <div className="mb-6">
                  {item.icon}
                </div>

                {/* Text Content */}
                <h3 className="text-white text-xl font-bold mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {item.desc}
                </p>

                {/* Dynamic Tag */}
                {item.tag && (
                  <span className={`inline-block px-3 py-1 rounded-md text-[10px] font-bold tracking-wider ${item.tagColor}`}>
                    {item.tag}
                  </span>
                )}

                {/* Hover Border Transition - Left to Right */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-500 ease-out group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#07080C] py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-8">
            <span className="text-indigo-500 font-bold tracking-[0.2em] text-xs uppercase">
              Fair & Transparent
            </span>
            <h2 className="text-3xl md:text-5xl font-black leading-[1] tracking-tighter text-white">
              The commission<br />
              model that<br />
              <span className="gradient-text">
                actually works
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
              No hidden fees. No monthly subscriptions. Our success is tied
              directly to yours.
            </p>

            <ul className="space-y-4">
              {benefits.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-emerald-500 mt-1 shrink-0" size={18} />
                  <p className="text-gray-300 text-sm md:text-base">
                    <span className="text-white font-bold">{item.label}</span> — {item.desc}
                  </p>
                </li>
              ))}
            </ul>
            <button className="group/btn relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] active:scale-95">
              <span className="text-white font-bold text-lg">Calculate My Earnings</span>
            </button>
          </div>

          <div className="relative h-auto sm:h-[420px] md:h-[550px] w-full max-w-[500px] mx-auto lg:mr-0 flex flex-col gap-4 sm:block">

            {/* 1. Social Followers Card (Top Right - Background) */}
            <div className="hidden sm:block sm:absolute sm:top-8 sm:right-0 self-end sm:self-auto z-10  
                  bg-[#0F0F13] border border-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-xl w-[78%] sm:w-auto 
                  animate-[bounce_4s_ease-in-out_infinite] translate-y-0 sm:translate-y-[1px] [animation-delay:1s]">
              <p className="text-[9px] text-gray-500 uppercase font-bold mb-4">Social Followers Gained</p>
              <p className="text-2xl md:text-3xl font-bold text-emerald-400 card-font">+12,400</p>
              <p className="text-[10px] text-gray-500 mt-2">This month via DigiMaker</p>
            </div>

            <div className="relative sm:absolute sm:top-1/2 sm:left-0 sm:-translate-y-1/2 
                  bg-gradient-to-br from-indigo-600 via-purple-600 to-orange-500 
                  p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.7)] w-[88%] sm:w-auto 
                  animate-[pulse_6s_linear_infinite] gradient-border">
              <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-6">Your Monthly Revenue</p>
              <p className="text-3xl md:text-4xl font-black text-white/40 mb-4 tracking-tighter card-font">₹2,40,000</p>
              <div className="space-y-2">
                <p className="text-[10px] text-white/40">After 85% split to you</p>
                <div className="h-1.5 w-full bg-black/30 rounded-full overflow-hidden">
                  <div className="h-full w-[85%] bg-blue-500 rounded-full shadow-[0_0_15px_white]" />
                </div>
                <div className="flex justify-between text-[10px] font-bold text-white/40 pt-1">
                  <span>Your Share: 85%</span>
                  <span>DiGi Fee: 15%</span>
                </div>
              </div>
            </div>

            {/* 3. Commission Paid Card (Bottom Right - Background) */}
            <div className="hidden sm:block sm:absolute sm:bottom-0 sm:right-0 self-end sm:self-auto z-20 
                  bg-[#0F0F13] border border-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-xl w-[74%] sm:w-auto 
                  animate-[bounce_4s_ease-in-out_infinite] [animation-delay:2.5s]">
              <p className="text-[9px] text-gray-500 uppercase font-bold mb-4">Commission Paid</p>
              <p className="text-2xl md:text-3xl font-bold text-orange-500 card-font">₹42,000</p>
              <p className="text-[10px] text-gray-500 mt-2">Only when YOU earn</p>
            </div>
          </div>

        </div>
      </section>
      <section className="marketplace-section">
        <div className="center reveal">
          <div className="section-label">Live Marketplace</div>
          <h2 className="section-title">Meet your fellow sellers</h2>
          <p className="section-sub">Thousands of businesses — from handmade crafts to digital services — are already thriving on DiGiMaker.</p>
        </div>

        <div className="marketplace-scroll" >
          <div className="mcard">
            <div className="mcard-img" >🧘</div>
            <div className="mcard-body">
              <div className="mcard-cat">Wellness &amp; Yoga</div>
              <div className="mcard-name">ZenFlow Studio</div>
              <div className="mcard-desc">Online yoga classes, guided meditation kits and wellness products shipped nationwide.</div>
            </div>
            <div className="mcard-footer">
              <div className="mcard-commission">Commission: <strong>15%</strong></div>
              <div className="mcard-join">Visit Store →</div>
            </div>
          </div>
          <div className="mcard">
            <div className="mcard-img">👗</div>
            <div className="mcard-body">
              <div className="mcard-cat">Fashion &amp; Apparel</div>
              <div className="mcard-name">Threads by Priya</div>
              <div className="mcard-desc">Handcrafted Gujarati and Rajasthani designer wear, delivered to 200+ cities.</div>
            </div>
            <div className="mcard-footer">
              <div className="mcard-commission">Commission: <strong>15%</strong></div>
              <div className="mcard-join">Visit Store →</div>
            </div>
          </div>
          <div className="mcard">
            <div className="mcard-img" >🌿</div>
            <div className="mcard-body">
              <div className="mcard-cat">Organic Food</div>
              <div className="mcard-name">FarmFresh Collective</div>
              <div className="mcard-desc">Certified organic spices, ghee, and superfoods directly from Gujarat farms.</div>
            </div>
            <div className="mcard-footer">
              <div className="mcard-commission">Commission: <strong>12%</strong></div>
              <div className="mcard-join">Visit Store →</div>
            </div>
          </div>
          <div className="mcard">
            <div className="mcard-img">🎨</div>
            <div className="mcard-body">
              <div className="mcard-cat">Digital Design</div>
              <div className="mcard-name">PixelCraft Agency</div>
              <div className="mcard-desc">Logo design, brand kits and social media templates — all 100% digital, instant delivery.</div>
            </div>
            <div className="mcard-footer">
              <div className="mcard-commission">Commission: <strong>15%</strong></div>
              <div className="mcard-join">Visit Store →</div>
            </div>
          </div>
          <div className="mcard">
            <div className="mcard-img">📚</div>
            <div className="mcard-body">
              <div className="mcard-cat">Education</div>
              <div className="mcard-name">SkillUp Academy</div>
              <div className="mcard-desc">Online courses on business, photography and digital marketing — Gujarati &amp; Hindi.</div>
            </div>
            <div className="mcard-footer">
              <div className="mcard-commission">Commission: <strong>10%</strong></div>
              <div className="mcard-join">Visit Store →</div>
            </div>
          </div>
        </div>
        <div className="center" >
          <button className="btn-big btn-big-ghost">Browse All Sellers →</button>
        </div>
      </section>
      
      <section className="bg-[#07080C] py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <span className="text-indigo-500 font-bold tracking-[0.2em] text-xs uppercase block mb-4">
              Real Seller Stories
            </span>
            <h2 className="text-3xl md:text-7xl font-black text-white leading-tight tracking-tighter">
              Results that speak<br />for themselves
            </h2>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {reviews.map((item, i) => (
              <div
                key={i}
                className="group relative bg-[#141720] border border-white/5 p-10 rounded-[2.5rem] transition-all duration-500 hover:scale-[1.02] hover:bg-[#15151C]"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-orange-500 text-orange-500" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 italic leading-relaxed mb-10 text-lg">
                  &quot;{item.quote}&quot;
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full ${item.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                    {item.initials}
                  </div>
                  <div>
                    <h4 className="text-white font-bold tracking-tight">{item.name}</h4>
                    <p className="text-gray-500 text-xs">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[linear-gradient(135deg, rgba(74, 108, 247, .08), rgba(139, 92, 246, .08), rgba(255, 107, 53, .05))] py-16 sm:py-20 lg:py-20 px-6 sm:px-10 lg:px-20">
        <div className="max-w-8xl mx-auto relative group">

          {/* Main Card Container */}
          <div className=" border border-white/7 rounded-[3rem] p-8 sm:p-10 md:p-10 text-center relative overflow-hidden">

            <span className="text-blue-500 font-bold tracking-[0.3em] text-[10px] md:text-xs uppercase block mb-6">
              Your Empire Starts Here
            </span>

            <h2 className="text-3xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter mb-8">
              Ready to <br />
              <span className="gradient-text">
                launch your store </span>today?
            </h2>

            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
              Join 2,800+ sellers already scaling with DiGiMaker. Free to start.
              Commission only when you sell. No excuses left.
            </p>

            {/* Button Group */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">

              {/* Primary Glowing Button */}
              <button className="group/btn relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] active:scale-95">
                <span className="text-white font-bold text-lg">🚀 Create Your Free Store</span>
              </button>
              <button className="px-8 py-4 bg-transparent border border-white/10 rounded-full text-white font-bold text-lg transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                Talk to a Seller Expert →
              </button>
            </div>

            <div className="mt-12 text-gray-500 text-xs font-medium tracking-wide">
              No credit card required · Setup in 2 minutes · Cancel anytime
            </div>
          </div>

        </div>
      </section>
      <footer className="bg-[#0E1018] p-14  border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-10">

            {/* Brand Column */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-black tracking-tighter text-white">
                Digi<span className="text-orange-500">Maker</span>
              </h2>
              <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
                The marketplace platform where sellers build, grow and earn —
                while we handle the digital heavy lifting on a commission basis.
              </p>
            </div>

            {/* Links Columns */}
            <div>
              <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-6">Platform</h4>
              <ul className="space-y-4">
                {footerLinks.platform.map(link => (
                  <li key={link}><a href="#" className="text-gray-500 text-sm hover:text-white transition">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-6">Company</h4>
              <ul className="space-y-4">
                {footerLinks.company.map(link => (
                  <li key={link}><a href="#" className="text-gray-500 text-sm hover:text-white transition">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-6">Support</h4>
              <ul className="space-y-4">
                {footerLinks.support.map(link => (
                  <li key={link}><a href="#" className="text-gray-500 text-sm hover:text-white transition">{link}</a></li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-600 text-[10px] md:text-xs">
              © 2025 DiGiMaker. Made with ❤️ in India. All rights reserved.
            </p>

            {/* Social Icons with Border Hover Effect */}
            <div className="flex gap-3">
              {[FaYoutube, FaInstagram, FaLinkedin, FaTwitter].map((Icon, i) => (
                <button
                  key={i}
                  className="w-10 h-10 flex items-center justify-center bg-[#0F0F13] text-gray-400 rounded-lg 
                           border border-transparent transition-all duration-300 
                           hover:border-white/20 hover:text-white hover:scale-110 hover:bg-[#16161D]"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
