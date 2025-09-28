"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaPhoneAlt, FaChevronDown } from "react-icons/fa";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Features Data for HRMS Software
const features = [
  {
    title: "Member Management",
    points: [
      "Member registration & onboarding",
      "KYC & document verification",
      "Profile & account management",
      "Membership hierarchy tracking",
    ],
  },
  {
    title: "Deposit Management",
    points: [
      "Fixed Deposit (FD) schemes",
      "Recurring Deposit (RD) schemes",
      "Daily Deposit Collection (DDS)",
      "Interest calculation & maturity reports",
    ],
  },
  {
    title: "Loan Management",
    points: [
      "Loan application & approval workflow",
      "Multiple loan types (Gold, Personal, Vehicle, Mortgage, etc.)",
      "EMI scheduling & repayment tracking",
      "Auto interest & penalty calculation",
    ],
  },
  {
    title: "Accounts & Transactions",
    points: [
      "Member ledger & passbook",
      "Cash book & bank book",
      "Journal entries & double-entry system",
      "Real-time balance updates",
    ],
  },
  {
    title: "E-Wallet & Payment System",
    points: [
      "Internal fund transfer",
      "EMI & deposit payments",
      "Withdrawal requests",
      "Transaction history",
    ],
  },
  {
    title: "Multi-Branch & Multi-User Support",
    points: [
      "Branch-wise setup & tracking",
      "Role-based access control",
      "Centralized branch data",
      "Branch performance reports",
    ],
  },
  {
    title: "Reports & Analytics",
    points: [
      "Deposit & loan reports",
      "Interest & maturity reports",
      "Collection & overdue reports",
      "Custom dashboards with charts",
    ],
  },
  {
    title: "Admin Panel",
    points: [
      "Member approval & monitoring",
      "Scheme/plan creation & setup",
      "Payment & fund management",
      "User activity tracking",
    ],
  },
  {
    title: "Payment Gateway Integration",
    points: [
      "Credit/Debit Cards",
      "Net Banking & UPI",
      "Mobile Wallets",
      "NEFT/RTGS/IMPS support",
    ],
  },
  {
    title: "Mobile App Support",
    points: [
      "iOS & Android apps",
      "EMI payment reminders",
      "Loan & deposit tracking",
      "Agent collection entry",
    ],
  },
  {
    title: "Data Security",
    points: [
      "SSL & encryption",
      "Two-factor authentication (2FA)",
      "Fraud detection alerts",
      "Secure backup & recovery",
    ],
  },
  {
    title: "Regulatory Compliance",
    points: [
      "RBI & MCA compliance reports",
      "GST & TDS integration",
      "Audit-ready statements",
      "Legal documentation & logs",
    ],
  },
  {
    title: "Communication Tools",
    points: [
      "SMS & email alerts",
      "Internal messaging system",
      "Notices & announcements",
    ],
  },
  {
    title: "Customizable Schemes",
    points: [
      "Custom FD, RD, DDS, Loan schemes",
      "Flexible interest setup",
      "Agent incentive management",
    ],
  },
  {
    title: "Third-Party Integration",
    points: [
      "Accounting software (Tally, Zoho, QuickBooks)",
      "CRM integration",
      "Marketing automation tools",
    ],
  },
];


// Timeline Item Component
function TimelineItem({ feature, index }: { feature: any; index: number }) {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, delay: index * 0.2 },
      });
    }
  }, [controls, inView, index]);

  const isLeft = index % 2 === 0;

  return (
    <div className="relative md:flex md:items-center mb-12">
      {isLeft && <div className="hidden md:block md:w-1/2"></div>}

      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={controls}
        className="relative md:w-1/2 p-4"
      >
        <div className="bg-white shadow-lg rounded-xl p-6 border-l-4 border-green-600 hover:shadow-2xl transition-shadow duration-300">
          <h3 className="text-xl font-semibold text-green-600 mb-2">
            {feature.title}
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1 text-m font-bold">
            {feature.points.map((point: string, idx: number) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>
      </motion.div>

      {!isLeft && <div className="hidden md:block md:w-1/2"></div>}

      <div className="absolute md:left-1/2 md:transform md:-translate-x-1/2 top-6 w-4 h-4 bg-green-600 rounded-full z-10 border-2 border-white"></div>
    </div>
  );
}

const Nidhi = () => {
  return (
    <main className="min-h-screen bg-[#f9fafa] text-[#0f3046]">
      {/* Top bar */}
      <div className="w-full h-12 bg-[black] text-white text-l">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-2">
          <a href="tel:08069061345" className="flex items-center gap-2 ">
            <FaPhoneAlt className="text-green-400" />
            08069061345
          </a>
        </div>
      </div>

      {/* Header (Navbar) - unchanged */}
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
              href="#gallery"
              className="hover:underline hover:underline-offset-4 hover:decoration-black"
            >
              Gallery
            </a>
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
      <section className="relative w-full h-[550px] md:h-[450px] overflow-hidden">
        <Image
          src="https://i.pinimg.com/originals/2f/b9/ca/2fb9cae9fdb0110d8a57e9cc394f35dd.gif"
          alt="Nidhi Banner"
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
            NIDHI/NBFC SOFTWARE
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="text-m md:text-m font-bold"
          >
            <Link href="/">Home</Link> &gt; <Link href="/Products">Products</Link> &gt; <Link href="/Nidhi">Nidhi/NBFC Software</Link>
          </motion.p>
        </div>
      </section>

     {/* Advantages */}
<section className="relative py-16 bg-gradient-to-r from-[#0f3046] to-[#062033] text-white">
  <div className="mx-auto max-w-7xl px-6 text-center">
    <h2 className="text-4xl md:text-5xl font-bold mb-6">
      Why Choose Our Nidhi/NBFC Software?
    </h2>
    <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-12">
      Manage members, deposits, loans, and compliance with a secure and
      automated financial management system designed for Nidhi Companies and NBFCs.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        {
          title: "Complete Member Management",
          desc: "Centralized member records with KYC, deposits, and loan details.",
        },
        {
          title: "Automated Deposits & Loans",
          desc: "Easily manage FD, RD, DDS, and loan EMI calculations with accuracy.",
        },
        {
          title: "Secure & Compliant",
          desc: "RBI/MCA compliant reports with advanced security & backup.",
        },
      ].map((item, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.05 }}
          className="bg-white/10 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
        >
          <h3 className="text-2xl md:text-3xl font-semibold text-green-400 mb-3">
            {item.title}
          </h3>
          <p className="text-white/80 md:text-lg">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  </div>
</section>


      {/* Core Features Timeline */}
      <section className="relative py-20 bg-[#f9fafa] text-[#0f3046]">
        <div className="mx-auto max-w-4xl px-6 relative">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-14">
            Core Features Timeline
          </h2>
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-green-200/50 transform -translate-x-1/2"></div>
          {features.map((feature, i) => (
            <TimelineItem key={i} feature={feature} index={i} />
          ))}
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

export default Nidhi;
