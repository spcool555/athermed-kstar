"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaPhoneAlt, FaChevronDown } from "react-icons/fa";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Leadership = () => {
  // Stats data with target values
  const stats = [
    { value: 2018, label: "Founded", suffix: "" },
    { value: 200, label: "Projects", suffix: "+" },
    { value: 50, label: "Professionals", suffix: "+" },
    { value: 99, label: "Satisfaction", suffix: "%" }
  ];

  // Enhanced Services data with more details
  const services = [
    {
      icon: "🛠️",
      title: "Custom Software Development",
      description: "Tailor-made applications designed to fit your unique business processes and challenges perfectly.",
      color: "from-blue-500 to-cyan-500",
      features: ["Business Analysis", "Solution Architecture", "Agile Development", "Quality Assurance"],
      benefits: ["Increased Efficiency", "Competitive Advantage", "Scalable Solutions", "Cost-Effective"],
      process: ["Discovery", "Planning", "Design", "Development", "Testing", "Deployment"]
    },
    {
      icon: "📱",
      title: "Mobile App Development",
      description: "Engaging, high-performance iOS and Android apps that connect you with your audience on the go.",
      color: "from-purple-500 to-indigo-500",
      features: ["Native & Cross-Platform", "UI/UX Design", "App Store Optimization", "Maintenance & Support"],
      benefits: ["Wider Reach", "Better Engagement", "Brand Visibility", "Customer Loyalty"],
      process: ["Strategy", "Design", "Development", "Testing", "Launch", "Marketing"]
    },
    {
      icon: "🌐",
      title: "Web Application Development",
      description: "Scalable, secure, and dynamic web platforms that deliver exceptional user experiences.",
      color: "from-green-500 to-emerald-500",
      features: ["Frontend Development", "Backend Development", "Database Design", "API Integration"],
      benefits: ["24/7 Accessibility", "Global Reach", "Improved SEO", "Higher Conversion"],
      process: ["Research", "Wireframing", "Design", "Development", "Testing", "Launch"]
    },
    {
      icon: "☁️",
      title: "Cloud Solutions & DevOps",
      description: "Streamlining your infrastructure for agility, security, and cost-efficiency with cloud migration and management.",
      color: "from-sky-500 to-blue-500",
      features: ["Cloud Migration", "Infrastructure as Code", "CI/CD Pipelines", "Monitoring & Scaling"],
      benefits: ["Reduced Costs", "Enhanced Security", "Improved Collaboration", "Faster Time-to-Market"],
      process: ["Assessment", "Planning", "Migration", "Optimization", "Monitoring", "Support"]
    },
    {
      icon: "🤖",
      title: "UI/UX Design",
      description: "Intuitive and beautiful interfaces that are a pleasure to use, driving engagement and satisfaction.",
      color: "from-pink-500 to-rose-500",
      features: ["User Research", "Wireframing", "Prototyping", "Usability Testing"],
      benefits: ["Higher User Retention", "Increased Conversions", "Brand Consistency", "Reduced Support Costs"],
      process: ["Research", "Analysis", "Design", "Testing", "Iteration", "Implementation"]
    },
    {
      icon: "🔧",
      title: "Software Modernization",
      description: "Breathing new life into legacy systems to improve performance, security, and functionality.",
      color: "from-amber-500 to-orange-500",
      features: ["System Assessment", "Refactoring", "Replatforming", "Performance Optimization"],
      benefits: ["Extended System Life", "Improved Security", "Better Performance", "Reduced Maintenance"],
      process: ["Assessment", "Strategy", "Modernization", "Testing", "Deployment", "Support"]
    }
  ];

  // Enhanced Mission, Vision & Values data
  const missionVisionValues = {
    mission: "To empower businesses of all sizes with innovative and reliable software solutions that solve real-world problems and create lasting value.",
    vision: "To be the most trusted and forward-thinking technology partner for innovators around the globe.",
    values: [
      {
        title: "Excellence in Execution",
        description: "We are obsessed with quality, attention to detail, and delivering on our promises.",
        icon: "⭐",
        quote: "Quality is not an act, it is a habit.",
        principles: ["Attention to Detail", "Reliability", "Consistency", "Accountability"]
      },
      {
        title: "Collaborative Partnership",
        description: "We view ourselves as an extension of your team. Your goals are our goals.",
        icon: "🤝",
        quote: "Alone we can do so little; together we can do so much.",
        principles: ["Shared Vision", "Open Communication", "Mutual Respect", "Team Synergy"]
      },
      {
        title: "Innovation with Purpose",
        description: "We explore cutting-edge technologies not for the sake of it, but to find the most effective solution for you.",
        icon: "💡",
        quote: "Innovation distinguishes between a leader and a follower.",
        principles: ["Creative Thinking", "Solution-Focused", "Future-Ready", "Pragmatic Approach"]
      },
      {
        title: "Transparency & Trust",
        description: "We believe in open communication, honesty, and building relationships that last.",
        icon: "🔍",
        quote: "Trust is built with consistency.",
        principles: ["Honesty", "Integrity", "Openness", "Reliability"]
      },
      {
        title: "Continuous Learning",
        description: "In a world that never stops evolving, neither do we. We are always learning, growing, and adapting.",
        icon: "📚",
        quote: "The beautiful thing about learning is that nobody can take it away from you.",
        principles: ["Curiosity", "Growth Mindset", "Knowledge Sharing", "Adaptability"]
      }
    ]
  };

  // Animated Counter Component
  const AnimatedCounter = ({ value, suffix = "", duration = 2000 }: { value: number; suffix?: string; duration?: number }) => {
    const [count, setCount] = useState(0);
    const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true });

    useEffect(() => {
      if (!inView) return;

      let startTime: number;
      const animateCount = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        
        setCount(Math.floor(progress * value));
        
        if (progress < 1) {
          requestAnimationFrame(animateCount);
        }
      };
      
      requestAnimationFrame(animateCount);
    }, [inView, value, duration]);

    return (
      <div ref={ref} className="text-2xl font-bold text-green-600">
        {count}{suffix}
      </div>
    );
  };

  // Enhanced Service Card Component
  const ServiceCard = ({ service, index }: { service: any; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [activeTab, setActiveTab] = useState("features");
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="relative group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background decoration */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-xl`}></div>
        
        {/* Card content */}
        <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl border border-gray-100">
          {/* Top accent */}
          <div className={`h-1 bg-gradient-to-r ${service.color}`}></div>
          
          <div className="p-6">
            {/* Icon and title */}
            <div className="flex items-center mb-4">
              <motion.div 
                className="text-4xl mr-4"
                animate={{ 
                  rotate: isHovered ? [0, -10, 10, 0] : 0,
                  scale: isHovered ? 1.2 : 1
                }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
            </div>
            
            {/* Description */}
            <p className="text-gray-600 mb-6">{service.description}</p>
            
            {/* Tab navigation */}
            <div className="flex border-b border-gray-200 mb-4">
              {["features", "benefits", "process"].map((tab) => (
                <button
                  key={tab}
                  className={`px-3 py-2 text-sm font-medium relative ${
                    activeTab === tab 
                      ? `text-${service.color.split('-')[1]}-600` 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {activeTab === tab && (
                    <motion.div 
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500"
                      layoutId="tabIndicator"
                    />
                  )}
                </button>
              ))}
            </div>
            
            {/* Tab content */}
            <div className="mb-6 min-h-[120px]">
              {activeTab === "features" && (
                <div className="space-y-2">
                  {service.features.map((feature: string, idx: number) => (
                    <div key={idx} className="flex items-center">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color} mr-2`}></div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              )}
              
              {activeTab === "benefits" && (
                <div className="space-y-2">
                  {service.benefits.map((benefit: string, idx: number) => (
                    <div key={idx} className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 mr-2"></div>
                      <span className="text-sm text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              )}
              
              {activeTab === "process" && (
                <div className="flex flex-wrap gap-2">
                  {service.process.map((step: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-700">
                      {step}
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            {/* Learn more link */}
            <motion.div 
              className="flex items-center text-green-600 font-medium"
              animate={{ x: isHovered ? 5 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <span>Learn more</span>
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </motion.div>
          </div>
        </div>
      </motion.div>
    );
  };

  // Value Card Component
  const ValueCard = ({ value, index }: { value: any; index: number }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
      >
        <div className="p-6">
          <div className="flex items-start mb-4">
            <div className="text-4xl mr-4">{value.icon}</div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
              <p className="text-gray-600 text-sm">{value.description}</p>
            </div>
          </div>
          
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-green-600 text-sm font-medium flex items-center"
          >
            {isExpanded ? "Show less" : "Learn more"}
            <svg 
              className={`ml-1 w-4 h-4 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          
          <motion.div
            initial={false}
            animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4 mt-4 border-t border-gray-100">
              <blockquote className="text-gray-500 italic text-sm mb-4 p-3 bg-gray-50 rounded-lg">
                "{value.quote}"
              </blockquote>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Key Principles:</h4>
                <div className="space-y-2">
                  {value.principles.map((principle: string, idx: number) => (
                    <div key={idx} className="flex items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm text-gray-600">{principle}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  };

  return (
    <main className="min-h-screen bg-[#f9fafa] text-[#0f3046]">
      {/* Top bar */}
      <div className="w-full h-12 bg-[black] text-white text-l">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-2">
          <a href="tel:08069061345" className="flex items-center gap-2">
            <FaPhoneAlt className="text-green-400" />
            08069061345
          </a>
        </div>
      </div>
      
      {/* Header (Navbar) */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Image
              src="https://ext.same-assets.com/1393796222/1124613565.png"
              alt="Probuz logo"
              width={140}
              height={40}
            />
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-lg text-black font-medium">
            <a
              href="/"
              className="hover:underline hover:underline-offset-4 hover:decoration-black"
            >
              Home
            </a>
            
            {/* Company with Dropdown */}
            <div className="relative group">
              <a
                href="#company"
                className="flex items-center gap-1 hover:underline hover:underline-offset-4 hover:decoration-black"
              >
                Company
                <FaChevronDown className="text-xs" />
              </a>
              <ul className="absolute left-0 mt-2 w-48 bg-white text-gray-500 shadow-lg rounded-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-opacity duration-200">
                {[
                  { name: "About Us", link: "About" },
                  { name: "Why Choose Us", link: "Whychoose" },
                  { name: "Leadership Team", link: "Leadership" },
                  { name: "Award & Recognition", link: "/awards" },
                  { name: "Pricing & Plans", link: "/pricing" },
                  { name: "Help & FAQs", link: "/faqs" },
                ].map((item, index) => (
                  <li
                    key={index}
                    className="relative px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer before:content-['\2192'] before:absolute before:left-2 before:opacity-0 before:text-green-500 hover:before:opacity-100 hover:pl-6 transition-all duration-200"
                  >
                    <a href={item.link} className="block w-full h-full">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* IT Solutions with Dropdown */}
            <div className="relative group">
              <span className="flex items-center gap-1 cursor-pointer hover:underline hover:underline-offset-4 hover:decoration-black">
                IT Solutions
                <FaChevronDown className="text-xs" />
              </span>
              <div className="absolute left-0 top-full mt-2 bg-white shadow-lg rounded-lg p-6 flex gap-8 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-[450px]">
                {/* Left Column */}
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">IT Solutions</h3>
                  <ul className="space-y-2 text-gray-500 text-sm">
                    {[
                      { name: "Software Development", link: "Softwared" },
                      { name: "Digital Marketing", link: "Digitalm" },
                      { name: "Technical Support", link: "Remote" },
                      { name: "API Servicing", link: "Apiservice" },
                      { name: "Security", link: "Security" },
                      { name: "Web Hosting", link: "Webhosting" },
                      { name: "App Development", link: "Appdevp" },
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 group/item cursor-pointer hover:text-gray-800"
                      >
                        <FaChevronDown className="text-xs opacity-0 text-green-500 group-hover/item:opacity-100 transition-opacity duration-200" />
                        <a href={item.link} className="hover:underline">
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Divider */}
                <div className="w-px bg-gray-200"></div>
                
                {/* Right Column */}
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Industries</h3>
                  <ul className="space-y-2 text-gray-500 text-sm">
                    {[
                      { name: "Health Care", link: "Health" },
                      { name: "Education", link: "School" },
                      { name: "Ecommerce", link: "Ecommerce" },
                      {name: "Technology" , link:"Tech"}
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 group/item cursor-pointer hover:text-gray-800"
                      >
                        <FaChevronDown className="text-xs opacity-0 text-green-500 group-hover/item:opacity-100 transition-opacity duration-200" />
                        <a href={item.link} className="hover:underline">
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            
            <Link
              href="/Products"
              className="hover:underline hover:underline-offset-4 hover:decoration-black"
            >
              Products
            </Link>
            <a
              href="#careers"
              className="hover:underline hover:underline-offset-4 hover:decoration-black"
            >
              Careers
            </a>
            <a
              href="#contacts"
              className="hover:underline hover:underline-offset-4 hover:decoration-black"
            >
              Contacts
            </a>
          </nav>
          
          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button className="p-2 rounded-md border border-gray-300">☰</button>
          </div>
        </div>
      </header>
      
      {/* Banner */}
      <section className="relative w-full h-screen md:h-[450px] overflow-hidden">
        <Image
          src="https://i.pinimg.com/originals/00/56/76/005676b619ce505d6ef74e21e1092204.gif"
          alt="About Us"
          fill
          priority
          className="object-cover brightness-75"
        />
        <div className="absolute inset-0 flex flex-col items-start justify-center text-white text-left px-8 md:px-16">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="text-4xl md:text-5xl font-bold mb-2"
          >
            LEADERSHIP
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="text-m md:text-m font-bold"
          >
            <Link href="/">Home</Link> &gt; <Link href="/">Company</Link> &gt; <Link href="/Leadership">Leadership</Link>
          </motion.p>
        </div>
      </section>

     
      
      {/* Footer */}
      <footer id="contacts" className="bg-[#091D40] text-white pt-14">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <Image
              src="https://ext.same-assets.com/1393796222/1124613565.png"
              alt="logo"
              width={160}
              height={48}
              className="w-32 sm:w-40"
            />
            <p className="mt-4 text-white/70 text-sm">
              2025 PROBUZ TECHNOLOGIES PVT. LTD All Rights Reserved.
            </p>
          </div>
          <div>
            <h5 className="font-semibold text-lg">Company</h5>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>About Us</li>
              <li>Why Choose us</li>
              <li>Career</li>
              <li>Contacts</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-lg">Solutions</h5>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>HRMS Software</li>
              <li>Payroll Management</li>
              <li>Attendance Systems</li>
              <li>Recruitment Solutions</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-lg">Resources</h5>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Refund Policy</li>
              <li>Legal</li>
              <li>Site map</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10">
          <div className="mx-auto max-w-7xl px-4 py-6 text-xs sm:text-sm text-white/70 flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-4 flex-wrap">
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
              <a href="#">YouTube</a>
            </div>
            <div className="flex items-center gap-3">
              <a className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 transition" href="#">
                App Store
              </a>
              <a className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 transition" href="#">
                Google Play
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Leadership;