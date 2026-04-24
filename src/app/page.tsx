"use client";
import { useEffect, useState } from "react";
import { Globe, Smartphone, PenTool, BarChart3, Handshake, ShieldCheck, Menu, X, Star, Megaphone, ShoppingCart, MessageCircle, Truck } from 'lucide-react';
import { FaYoutube, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [active, setActive] = useState("website");
  const [expanded, setExpanded] = useState(false);
  const [activate, setActivate] = useState(0);
  const [activated, setActivated] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivated((prev) => (prev + 1) % journey.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const DATA = [
    {
      key: "website",
      title: "Website",
      icon: Globe,
      image: "/images/website.png",
      heading: "Website – Build High-Converting Storefronts",
      stats: ["⚡ Fast Load", "📱 Mobile First", "🎨 Custom UI"],
      points: [
        {
          title: "Modern Storefront",
          desc: "Create visually stunning websites with high-performance UI/UX",
        },
        {
          title: "Mobile Optimized",
          desc: "Fully responsive design ensuring seamless mobile shopping",
        },
        {
          title: "SEO Ready",
          desc: "Built-in SEO structure to improve search engine rankings",
        },
        {
          title: "Custom Branding",
          desc: "Personalize your store with unique brand identity",
        },
        {
          title: "Fast Performance",
          desc: "Lightning-fast load speeds to reduce bounce rates",
        },
      ],
    },

    {
      key: "marketing",
      title: "Marketing",
      icon: Megaphone,
      image: "/images/marketing.png",
      heading: "Marketing – 100% Impact, 0% Commission",
      stats: ["📈 +120% ROAS", "🎯 3M+ Reach", "💰 ₹0 Upfront"],
      points: [
        {
          title: "Effortless Ad Management",
          desc: "Integrate with Meta & Google to reach the right customers",
        },
        {
          title: "Postpaid Marketing",
          desc: "Run campaigns without upfront cost, pay only after results",
        },
        {
          title: "UGC & Influencer Marketing",
          desc: "Leverage authentic content to build brand trust and engagement",
        },
        {
          title: "RTO Adjusted Marketing",
          desc: "Minimize return losses with smart audience targeting",
        },
        {
          title: "Multi Pixel Support",
          desc: "Track multiple products and optimize campaign performance",
        },
      ],
    },

    {
      key: "conversion",
      title: "Conversion",
      icon: ShoppingCart,
      image: "/images/conversion.png",
      heading: "Conversion – Turn Visitors into Customers",
      stats: ["📊 +35% Sales", "⚡ Faster Checkout", "🎯 Smart Funnels"],
      points: [
        {
          title: "Optimized Checkout",
          desc: "Reduce drop-offs with a fast and simplified checkout experience",
        },
        {
          title: "Smart Funnels",
          desc: "Guide users through personalized buying journeys",
        },
        {
          title: "A/B Testing",
          desc: "Test different strategies to maximize conversion rates",
        },
        {
          title: "Upsell & Cross-sell",
          desc: "Increase order value with intelligent product suggestions",
        },
        {
          title: "Behavior Tracking",
          desc: "Understand user actions to improve conversion strategy",
        },
      ],
    },

    {
      key: "whatsapp",
      title: "Whatsapp",
      icon: MessageCircle,
      image: "/images/whatsapp.png",
      heading: "WhatsApp – Engage & Convert Instantly",
      stats: ["💬 Instant Reply", "📩 Bulk Messaging", "🤖 Automation"],
      points: [
        {
          title: "Automated Replies",
          desc: "Respond instantly to customer queries with smart automation",
        },
        {
          title: "Broadcast Campaigns",
          desc: "Send bulk promotional messages directly to customers",
        },
        {
          title: "Order Notifications",
          desc: "Keep customers updated with real-time order alerts",
        },
        {
          title: "Lead Nurturing",
          desc: "Convert leads into buyers with personalized communication",
        },
        {
          title: "Customer Support",
          desc: "Provide seamless support through WhatsApp chat",
        },
      ],
    },

    {
      key: "shipping",
      title: "Shipping",
      icon: Truck,
      image: "/images/shipping.png",
      heading: "Shipping – Fast & Reliable Fulfillment",
      stats: ["🚚 Fast Delivery", "📍 Live Tracking", "📦 Easy Returns"],
      points: [
        {
          title: "Fast Delivery",
          desc: "Deliver products quickly with optimized logistics network",
        },
        {
          title: "Order Tracking",
          desc: "Real-time tracking updates for customers",
        },
        {
          title: "Courier Integration",
          desc: "Seamless integration with multiple courier partners",
        },
        {
          title: "COD Support",
          desc: "Enable cash-on-delivery for wider customer reach",
        },
        {
          title: "Returns Management",
          desc: "Handle returns efficiently with automated workflows",
        },
      ],
    },
  ];

  const current = DATA.find((item) => item.key === active);

  const founders = [
    {
      name: "Utsav Savaliya",
      role: "Founder & CEO",
      image: "/images/utsav.jpg",
      quote: "We’re building the future of digital commerce.",
      bio: "10+ years in tech, helped scale multiple startups and build high-performing SaaS products.",
      experience: "Ex-Startup | 10+ Years Experience",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Rahul Mehta",
      role: "Co-Founder & CTO",
      image: "/images/utsav1.jpg",
      quote: "Technology should simplify growth, not complicate it.",
      bio: "Expert in scalable architecture, leading engineering teams to build reliable platforms.",
      experience: "Ex-Amazon | System Architect",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Utsav Patel",
      role: "Co-Founder & CMO",
      image: "/images/utsav1.jpg",
      quote: "Marketing is about connecting, not just selling.",
      bio: "Specialist in performance marketing and brand growth strategies.",
      experience: "Ex-Google | Growth Expert",
      linkedin: "#",
      twitter: "#",
    },
  ];

  const journey = [
    {
      step: "01",
      title: "Understand Your Vision",
      desc: "We analyze your business goals, audience, and brand identity to build a strong foundation.",
      image: "/images/vision.png",
    },
    {
      step: "02",
      title: "Design & Build Website",
      desc: "We create modern, responsive, and high-performing websites tailored to your needs.",
      image: "/images/build.png",
    },
    {
      step: "03",
      title: "Create Engaging Content",
      desc: "We produce high-quality videos and creatives to capture attention and build your brand.",
      image: "/images/content.png",
    },
    {
      step: "04",
      title: "Launch & Grow",
      desc: "We launch your digital presence and help you attract and convert customers.",
      image: "/images/grow.png",
    },
    {
      step: "05",
      title: "Scale & Optimize",
      desc: "We continuously improve performance and scale your business with data-driven strategies.",
      image: "/images/optimize.png",
    },
  ];

  const services = [
    {
      title: "Website Growth",
      icon: "🌐",
      desc: "High-performance websites that convert visitors into clients.",
      details: [
        "Fast loading speed",
        "SEO optimized",
        "Modern UI/UX",
        "Mobile responsive",
      ],
    },
    {
      title: "Video Editing",
      icon: "🎬",
      desc: "Engaging videos that capture attention instantly.",
      details: [
        "Reels & Ads editing",
        "Motion graphics",
        "Color grading",
        "High engagement edits",
      ],
    },
    {
      title: "Digital Strategy",
      icon: "📈",
      desc: "Grow your brand with smart digital planning.",
      details: [
        "Marketing strategy",
        "Audience targeting",
        "Conversion optimization",
        "Growth analytics",
      ],
    },
  ];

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
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (

    <main className="text-white overflow-x-hidden">

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-black/50">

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
          className={`fixed top-0 left-0 w-full z-50 transition-all duration-[0.4s] py-[1.2rem] px-10 flex justify-between items-center ${scrolled
            ? "bg-[rgba(7,8,12,0.9)] backdrop-blur-[20px] py-[0.9rem] px-10 border-b border-[rgba(255,255,255,0.07)]"
            : "bg-transparent"
            }`}
        >
          {/* LOGO */}
          <h1 className="text-[1.5rem] font-black tracking-tighter text-white">
            Digi<span className="text-orange-500">Maker</span>
          </h1>

          {/* DESKTOP MENU (from lg+) */}
          <nav className="hidden lg:flex gap-[2.5rem]">
            <a href="#" className="hover:text-white">How It Works</a>
            <a href="#" className="hover:text-white">Features</a>
            <a href="#" className="hover:text-white">Commission</a>
            <a href="#" className="hover:text-white">Marketplace</a>
          </nav>

          {/* RIGHT BUTTONS (from lg+) */}
          <div className="hidden lg:flex gap-[1rem]">
            {/* <Link href="#"> */}
            <button onClick={() => (window.location.href = "#")} className="py-[0.55rem] px-[1.3rem] text-[0.875rem] border border-gray-200 rounded-full transition-all duration-300 hover:border-blue-500 hover:text-blue-500">
              Sign In
            </button>
            {/* </Link> */}
            <button onClick={() => (window.location.href = "#")} className="py-[0.6rem] px-[1.5rem] text-[0.875rem] rounded-full bg-gradient-to-r from-blue-500 to-purple-500">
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

            <button onClick={() => setIsOpen(false)} className="px-4 py-3 border border-gray-500 rounded-full">
              <a href="#">
                Sign In</a>
            </button>

            <button onClick={() => setIsOpen(false)} className="px-4 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500">
              <a href="#">
                Get Started Free</a>
            </button>
          </div>
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 text-center mt-32 px-[3rem] mb-20">

          <div className="hero-badge">
            <div className="hero-badge-dot"></div>
            Now live · 2,800+ sellers already growing
          </div>

          <h1 className="hero-title">
            Build. Sell. Grow.<br />
            <span className="gradient-text">We Handle the Rest.</span>
          </h1>

          <p className="max-w-[560px] mt-0 mx-auto mb-10 text-center text-gray-400 text-[0.8rem] md:text-[1.05rem] hero-sub leading-[1.7]">
            DiGiMaker is the all-in-one marketplace where you launch your online store, and we manage your social media &amp; content — all on a simple commission model. No upfront cost, ever.
          </p>

          <div className="mt-10 flex justify-center gap-[1rem] flex-wrap hero-btn">
            <button className="group/btn relative lg:px-[2.2rem] lg:py-[.9rem] px-[2rem] py-[1rem] text-[.7rem] bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center text-white font-bold lg:text-[1rem] shadow-[0_0_40px_rgba(99,102,241,0.4)] transition-all duration-300 hover:shadow-[0_0_60px_rgba(99,102,241,0.6)]">
              🚀 Start Selling Free
            </button>
            <button className="lg:px-[2.2rem] lg:py-[.9rem] px-[2rem] py-[1rem] text-[.7rem] bg-transparent border border-white/10 rounded-full text-white font-bold lg:text-[1rem] transition-all duration-300 hover:bg-white/10 hover:border-white/20">
              ▶ Watch 2-min Demo
            </button>
          </div>

          {/* SCROLL INDICATOR */}
          <div className="hero-scroll-hint">
            <div className="scroll-line"></div>
            Scroll to explore
          </div>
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


      <section className="px-[3rem] py-[7rem] text-center bg-[#07080C]">

        {/* TOP LABEL */}
        <p className="text-blue-400 tracking-[.12em] text-[0.6rem] md:text-xs mb-[1rem]">
          SIMPLE PROCESS
        </p>

        {/* HEADING */}
        <h2 className="text-2xl lg:text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] font-extrabold tracking-[-1px] mb-[1.2rem]">
          Up & selling in 3 steps
        </h2>

        {/* SUBTEXT */}
        <p className="max-w-xl leading-[1.7] mx-auto text-gray-400 text-[.8rem] md:text-[1.05rem] ">
          No tech skills needed. No upfront investment. Just your products and
          ambition — we do the rest.
        </p>

        {/* CARDS */}
        <div className="mt-16 grid lg:grid-cols-3 gap-8">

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
              className="group relative rounded-2xl p-[1px] transition-all duration-300 hover:-translate-y-[6px] hover:border-white/10 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-500 opacity-0 group-hover:opacity-100 transition duration-300"></div>

              {/* CARD */}
              <div className="relative rounded-2xl bg-[#141720] p-[1.5rem] md:p-[3.5rem] h-full transition-all duration-300">
                {/* BIG NUMBER */}
                <span className="absolute top-6 right-6 text-5xl md:text-7xl font-extrabold text-white/5 group-hover:text-white/10 transition card-font">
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
                <h3 className="text-[1.3rem] font-semibold mb-[.75rem] group-hover:text-white text-left">
                  {item.title}
                </h3>
                {/* DESC */}
                <p className="text-gray-400 text-[.92rem] leading-[1.7] group-hover:text-gray-300 text-left">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="w-full mx-auto px-[3rem] py-[7rem] grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-start lg:items-center bg-[#0E1018]">
        <div className="space-y-8">
          <span className="text-blue-500 font-bold tracking-widest text-[0.6rem] md:text-xs leading-[.12em] mb-[1rem] uppercase">
            Everything Included
          </span>
          <h2 className="text-2xl lg:text-[clamp(2rem,4vw,3.2rem)] tracking-[1.1] mb-[1.2rem] font-extrabold">
            One platform.<br />
            <span>Infinite possibilities.</span>
          </h2>
          <p className="text-gray-400 text-[.8rem] md:text-[1.05rem] max-w-[560px] sm:max-w-md">
            From your first product listing to managing 10,000 daily orders —
            DigiMaker scales with you at every stage.
          </p>
          <button className="group/btn relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center gap-3 shadow-[0_0_40px_rgba(99,102,241,0.6)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(99,102,241,0.6)]">
            <span className="text-white font-bold text-[0.7rem] md:text-[1rem]">Explore All Features</span>
          </button>
        </div>

        {/* Right Content (Stats Card) */}
        <div className="relative w-full overflow-hidden min-w-0">
          {/* Background Glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 blur-3xl rounded-full" />

          <div className="relative bg-[#161923] border border-white/5 rounded-[2.5rem] p-8 sm:p-10 backdrop-blur-sm w-full min-w-0">
            <div className="text-xs text-gray-500">
              Platform Performance — Last 30 days
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-0 sm:gap-x-6 mt-4">
              {/* Stat 1 */}
              <div className="bg-[#141720] backdrop-blur-md border border-white/1 rounded-2xl p-4 min-w-0">
                <p className="text-xs text-gray-500 mb-2">Avg Revenue/Seller</p>
                <p className="text-2xl sm:text-[1.3rem] font-bold text-emerald-400 card-font">
                  ₹48,200
                </p>
                <p className="text-[10px] text-emerald-500 mt-1">↑ 34% vs last month</p>
              </div>

              {/* Stat 2 */}
              <div className="bg-[#141720] backdrop-blur-md border border-white/1 rounded-2xl p-4 min-w-0">
                <p className="text-xs text-gray-500 mb-2">Social Reach</p>
                <p className="text-2xl sm:text-[1.3rem] font-bold text-blue-400 card-font">2.4M</p>
                <p className="text-[10px] text-blue-500 mt-1">↑ 61% reach growth</p>
              </div>

              {/* Stat 3 */}
              <div className="bg-[#141720] backdrop-blur-md border border-white/1 rounded-2xl p-4 min-w-0">
                <p className="text-xs text-gray-500 mb-2">New Sellers</p>
                <p className="text-2xl sm:text-[1.3rem] font-bold text-orange-500 card-font">+284</p>
                <p className="text-[10px] text-orange-600/70 mt-1">This month alone</p>
              </div>

              {/* Stat 4 */}
              <div className="bg-[#141720] backdrop-blur-md border border-white/1 rounded-2xl p-4 min-w-0">
                <p className="text-xs text-gray-500 mb-2">Commission Split</p>
                <p className="text-2xl sm:text-[1.3rem] font-bold text-indigo-300 card-font">85/15</p>
                <p className="text-[10px] text-indigo-400 mt-1">You keep 85%</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#0E1018] px-[3rem] pb-[7rem]">
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, index) => (
              <div
                key={index}
                className="group relative bg-[#161923] border border-[rgba(255,255,255,0.07)] p-8 rounded-3xl transition-all duration-300 hover:-translate-y-[6px] hover:border-white/10 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] overflow-hidden"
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

      <section className="bg-[#07080C] px-[3rem] py-[7rem]">
        <div className="commission-inner">
          <div>

            <p className="text-blue-400 tracking-[.12em] text-[0.6rem] md:text-xs mb-[1rem]">
              Fair &amp; Transparent
            </p>

            {/* HEADING */}
            <h2 className="text-2xl lg:text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] font-extrabold tracking-[-1px] mb-[1.2rem]">
              The commission<br />model that <span className="gradient-text">actually works</span>
            </h2>

            {/* SUBTEXT */}
            <p className="max-w-xl leading-[1.7] text-gray-400 text-[0.8rem] md:text-[1.05rem] ">
              No hidden fees. No monthly subscriptions. Our success is tied directly to yours — the better you perform, the less commission you pay.
            </p>


            <ul className="comm-tag">
              <li className="comm-tag-list">
                <span className="check-icon"><svg viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" /></svg></span>
                <span><strong>₹0 to start</strong> — No setup fee, no monthly charge, ever</span>
              </li>
              <li className="comm-tag-list">
                <span className="check-icon"><svg viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" /></svg></span>
                <span><strong>15% flat commission</strong> — We take 15%, you keep 85% of every sale</span>
              </li>
              <li className="comm-tag-list">
                <span className="check-icon"><svg viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" /></svg></span>
                <span><strong>Tier rewards</strong> — Grow past ₹5L/month and commission drops to 10%</span>
              </li>
              <li className="comm-tag-list">
                <span className="check-icon"><svg viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" /></svg></span>
                <span><strong>Weekly payouts</strong> — Direct bank transfers every Friday</span>
              </li>
            </ul>
            <button className="btn-big btn-big-primary mt-[2.5rem]">Calculate My Earnings</button>
          </div>

          <div className="commission-visual">
            <div className="comm-card comm-card-main gradient-border">
              <div className="comm-label">Your monthly revenue</div>
              <div className="comm-value blue">₹2,40,000</div>
              <div className="comm-meta">After 85% split to you</div>
              <div className="comm-bar"><div className="comm-bar-fill"></div></div>
              <div className="mt-[0.5rem] flex justify-between">
                <span className="text-[0.75rem] text-[#8892A4]">Your Share: 85%</span>
                <span className="text-[0.75rem] text-[#8892A4]">DiGi Fee: 15%</span>
              </div>
            </div>
            <div className="comm-card comm-card-float1">
              <div className="comm-label">Social Followers Gained</div>
              <div className="comm-value teal">+12,400</div>
              <div className="comm-meta">This month via DiGiMaker team</div>
            </div>
            <div className="comm-card comm-card-float2">
              <div className="comm-label">Commission Paid</div>
              <div className="comm-value coral">₹42,000</div>
              <div className="comm-meta">Only when YOU earn</div>
            </div>
          </div>
        </div>
      </section>
      <section className="marketplace-section">
        <div className="center">
          <p className="text-blue-400 tracking-[.12em] text-[0.6rem] md:text-xs mb-[1rem]">Live Marketplace
          </p>

          {/* HEADING */}
          <h2 className="text-2xl lg:text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] font-extrabold tracking-[-1px] mb-[1.2rem]">
            Meet your fellow sellers
          </h2>

          {/* SUBTEXT */}
          <p className="max-w-xl leading-[1.7] mx-auto text-gray-400 text-[0.8rem] md:text-[1.05rem] ">
            Thousands of businesses — from handmade crafts to digital services — are already thriving on DiGiMaker.
          </p>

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
        <div className="center mt-[2.5rem]" >
          <button className="btn-big btn-big-ghost text-[0.5rem]">Browse All Sellers →</button>
        </div>
      </section>

      <section className="bg-[#07080C] py-[7rem] px-[3rem] overflow-hidden">
        <div className="mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <p className="text-blue-400 tracking-[.12em] text-[0.75rem] mb-[1rem]">Real Seller Stories</p>

            {/* HEADING */}
            <h2 className="text-2xl lg:text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] font-extrabold tracking-[-1px] mb-[1.2rem]">
              Results that speak<br />for themselves
            </h2>

          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {reviews.map((item, i) => (
              <div
                key={i}
                className="group relative bg-[#141720] border border-white/5 px-6 py-10 rounded-[2rem] transition-all duration-300 hover:-translate-y-[6px] hover:border-white/10 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} className="fill-orange-500 text-orange-500" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[#C8D0E0] italic leading-[1.7] mb-8 text-[.95rem]">
                  &quot;{item.quote}&quot;
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center text-white font-bold text-[.85rem] shadow-lg card-font`}>
                    {item.initials}
                  </div>
                  <div>
                    <h4 className="text-white text-[.9rem] font-bold tracking-tight">{item.name}</h4>
                    <p className="text-gray-500 text-[.78rem]">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[linear-gradient(135deg, rgba(74, 108, 247, .08), rgba(139, 92, 246, .08), rgba(255, 107, 53, .05))] py-[7rem] px-[3rem]">
        <div className="max-w-8xl mx-auto relative group">

          {/* Main Card Container */}
          <div className=" border border-white/7 rounded-[3rem] p-8 sm:p-10 md:p-10 text-center relative overflow-hidden">

            <span className="text-blue-500 font-bold tracking-[.12em] text-[.6rem] md:text-xs uppercase block mb-[1rem]">
              Your Empire Starts Here
            </span>

            <h2 className="text-2xl lg:text-[clamp(2rem,5vw,4rem)] font-black text-white leading-[1.1] tracking-[-1.5px] mb-[1.2rem] max-w-[700px] mx-auto">
              Ready to <br />
              <span className="gradient-text">
                launch your store </span>today?
            </h2>

            <p className="text-gray-400 text-[0.8rem] md:text-[1.05rem] max-w-[700px] mx-auto mb-12 leading-[1.7]">
              Join 2,800+ sellers already scaling with DiGiMaker. Free to start.
              Commission only when you sell. No excuses left.
            </p>

            {/* Button Group */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="group/btn relative md:px-[2.2rem] md:py-[.9rem] px-[1.5rem] py-[.5rem] bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center text-white font-bold md:text-[1rem] text-[0.7rem] shadow-[0_0_40px_rgba(99,102,241,0.4)] transition-all duration-300 hover:shadow-[0_0_60px_rgba(99,102,241,0.6)]">
                🚀 Create Your Free Store
              </button>
              <button className="md:px-[2.2rem] md:py-[.9rem] px-[1.5rem] py-[.5rem] bg-transparent border border-white/10 rounded-full text-white font-bold md:text-[1rem] text-[.7rem] transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                Talk to a Seller Expert →
              </button>
            </div>

            <div className="mt-6 text-gray-500 text-[0.5rem] md:text-[0.8rem] font-medium tracking-wide">
              No credit card required · Setup in 2 minutes · Cancel anytime
            </div>
          </div>

        </div>
      </section>

      <section className="bg-[#07080C] text-white py-[7rem] px-[3rem] md:px-16">

        <div className="w-full overflow-x-auto scrollbar-hide">
          <div className="flex gap-4 mb-12 bg-[#141720] backdrop-blur p-3 rounded-full w-max mx-auto">

            {DATA.map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  setActive(item.key);
                  setExpanded(false);
                }}
                className={`whitespace-nowrap px-6 py-2 rounded-full transition-all duration-300 text-sm md:text-base flex-shrink-0
                    ${active === item.key
                    ? "bg-white text-black shadow-lg"
                    : "border border-zinc-700 text-gray-300 hover:bg-zinc-800"
                  }`}
              >
                {item.title}
              </button>
            ))}

          </div>
        </div>

        {/* 🔹 Content */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* LEFT IMAGE */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current?.image}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-3xl overflow-hidden group"
            >
              <img
                src={current?.image}
                className="w-full h-full object-cover rounded-3xl"
              />

              {/* Floating Stats */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap justify-between state">
                {current?.stats.map((s, i) => (
                  <div
                    key={i}
                    className="relative px-5 py-3 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-3 min-w-[140px]"
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#141720] text-white text-md font-bold">
                      {s.split(" ")[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {s.split(" ")[1]}
                      </p>
                      <p className="text-xs text-gray-400">
                        {s.split(" ").slice(2).join(" ")}
                      </p>
                    </div>
                  </div>
                ))}

              </div>

            </motion.div>
          </AnimatePresence>

          {/* RIGHT CONTENT */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current?.heading}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.4 }}
              className="bg-[#141720] rounded-3xl p-8 shadow-xl"
            >
              <h3 className="text-2xl md:text-3xl font-semibold mb-6">
                {current?.heading}
              </h3>


              <div className="space-y-4">
                {current?.points.map((p, i) => (
                  <div key={i}>

                    {/* Title */}
                    <p className="font-semibold text-white flex items-center gap-2">
                      ✔ {p.title}
                    </p>

                    {/* Animated Description */}
                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="text-gray-400 text-sm mt-1">
                            {p.desc}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                ))}
              </div>

              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-6 text-blue-400 hover:text-blue-300 transition"
              >
                {expanded ? "View Less ↑" : "View More ↓"}
              </button>


              {/* Result Box */}
              <div className="mt-6 p-4 rounded-xl bg-white/5 text-sm text-gray-300">
                💡 Brands using this saw up to <b>35% higher conversions</b>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </section>


      <section className="py-[7rem] px-[3rem] bg-[#0E1018] text-white">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-2xl lg:text-[clamp(2rem,5vw,4rem)] font-bold mb-4">
            Meet Our Founders
          </h2>
          <p className="text-gray-400 text-[0.8rem] md:text-[1.05rem]">
            The minds behind the product, building solutions for modern businesses.
          </p>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* LEFT IMAGE */}
          <AnimatePresence mode="wait">
            <motion.div
              key={founders[activate].image}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="flex justify-center items-center"
            >
              <img
                src={founders[activate].image}
                className="w-40 h-40 md:w-80 md:h-80 object-cover rounded-full shadow-lg"
              />
            </motion.div>
          </AnimatePresence>

          {/* RIGHT CONTENT */}
          <AnimatePresence mode="wait">
            <motion.div
              key={founders[activate].name}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.4 }}
              className="bg-[#141720] backdrop-blur rounded-3xl p-8 shadow-xl card-font"
            >
              <h3 className="text-2xl md:text-3xl font-semibold">
                {founders[activate].name}
              </h3>

              <p className="text-purple-400 mb-2">
                {founders[activate].role}
              </p>

              <p className="text-sm text-gray-400 mb-4">
                {founders[activate].experience}
              </p>

              {/* Quote */}
              <p className="italic text-lg mb-6 text-gray-200">
                “{founders[activate].quote}”
              </p>

              {/* Bio */}
              <p className="text-gray-400 mb-6">
                {founders[activate].bio}
              </p>

              {/* Social */}
              <div className="flex gap-4">
                <a
                  href={founders[activate].linkedin}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition"
                >
                  <FaLinkedin size={18} />
                </a>
                <a
                  href={founders[activate].twitter}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition"
                >
                  <FaTwitter size={18} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Bottom Selector (Scrollable Tabs) */}
        <div className="mt-12 overflow-x-auto scrollbar-hide">
          <div className="flex gap-4 w-max mx-auto">

            {founders.map((f, i) => (
              <button
                key={i}
                onClick={() => setActivate(i)}
                className={`flex items-center gap-3 px-4 py-2 rounded-full transition-all
                ${activate === i
                    ? "bg-white text-black"
                    : "bg-zinc-800 text-gray-300 hover:bg-zinc-700"
                  }`}
              >
                <img
                  src={f.image}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-sm card-font">{f.name}</span>
              </button>
            ))}

          </div>
        </div>

      </section>

      <section className="py-[7rem] px-[3rem] md:px-16 bg-[#07080C] text-white">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-2xl lg:text-[clamp(2rem,5vw,4rem)] font-bold mb-4 card-font">
            Your Journey with Digi Maker
          </h2>
          <p className="text-gray-400 text-[0.8rem] md:text-[1.05rem]">
            From idea to growth — we guide you at every step of your digital journey.
          </p>
        </div>

        <div className="w-full flex justify-center mb-12">
          <div className="relative w-full max-w-4xl">

            {/* Line Background */}
            <div className="absolute top-4 left-0 w-full h-[2px] bg-zinc-700" />

            {/* Animated Active Line */}
            <div
              className="absolute top-4 left-0 h-[2px] bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-500"
              style={{
                width: `${(activated / (journey.length - 1)) * 100}%`,
              }}
            />

            {/* Steps */}
            <div className="relative flex justify-between">
              {journey.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setActivated(i)}
                  className="flex flex-col items-center gap-2"
                >
                  {/* Dot */}
                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded-full border-2 transition-all duration-300
              ${i <= activated
                        ? "bg-purple-500 border-purple-500 text-white"
                        : "bg-black border-zinc-600 text-gray-400"
                      }`}
                  >
                    {i + 1}
                  </div>

                  {/* Step Number */}
                  {/* <span
            className={`text-xs ${
              i === activated ? "text-white" : "text-gray-500"
            }`}
          >
            {item.step}
          </span> */}
                </button>
              ))}
            </div>
          </div>
        </div>


        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* LEFT IMAGE */}
          <AnimatePresence mode="wait">
            <motion.div
              key={journey[activated].image}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="flex justify-center items-center"
            >
              <img
                src={journey[activated].image}
                className="h-40 md:w-[80%] md:h-80 object-cover shadow-lg rounded-[40px]"
              />
            </motion.div>
          </AnimatePresence>

          {/* RIGHT CONTENT */}
          <AnimatePresence mode="wait">
            <motion.div
              key={journey[activated].title}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.4 }}
              className="bg-[#141720] backdrop-blur rounded-3xl p-8 shadow-xl"
            >
              <p className="text-purple-400 mb-2 text-sm">
                Step {journey[activated].step}
              </p>

              <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                {journey[activated].title}
              </h3>

              <p className="text-gray-400 mb-6">
                {journey[activated].desc}
              </p>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-zinc-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${((activated + 1) / journey.length) * 100}%`,
                  }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              {/* Step Count */}
              <p className="text-xs text-gray-500 mt-2">
                Step {activated + 1} of {journey.length}
              </p>

            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      <section className="py-[7rem] px-[3rem] bg-[#0E1018] text-white overflow-hidden">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-2xl lg:text-[clamp(2rem,5vw,4rem)] font-bold text-center mb-4 card-font">
            We help you succeed
          </h2>
          <p className="text-gray-400 text-[0.8rem] md:text-[1.05rem]">
            The only company that works for your profitability!
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: i * 0.12,
                duration: 0.5,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              whileHover={{ scale: 1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelected(item)}
              className="
              transform-gpu will-change-transform
              cursor-pointer p-6 rounded-2xl
              bg-white/5 border border-white/10
              hover:border-white/40
              transition-all duration-300
            "
            >
              <h3 className="text-xl font-semibold mb-2">
                {item.icon} {item.title}
              </h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                className="bg-white/10 backdrop-blur-2xl border border-white/20 text-white rounded-3xl p-8 max-w-lg w-full relative shadow-2xl"
                initial={{ scale: 0.6, opacity: 0, rotate: -5 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ type: "spring", stiffness: 120 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close */}
                <button
                  className="absolute top-4 right-5 text-xl hover:rotate-90 transition"
                  onClick={() => setSelected(null)}
                >
                  ✕
                </button>

                {/* Title */}
                <motion.h3
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl font-bold mb-4"
                >
                  {selected.icon} {selected.title}
                </motion.h3>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-gray-300 mb-6"
                >
                  {selected.desc}
                </motion.p>

                {/* List */}
                <ul className="space-y-3">
                  {selected.details.map((point: string, i: number) => (
                    <motion.li
                      key={i}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <span className="text-green-400">✔</span> {point}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <footer className="bg-[#0E1018] px-[3rem] pt-[7rem] pb-[2rem] border-t border-white/5">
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
      </footer>
    </main>
  );
}
