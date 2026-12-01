"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { profile } from "@/data/profile";
import { ChevronDown, Sparkles } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesDropdownOpen, setResourcesDropdownOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  // Note: Experience and Courses are hidden from public menus per privacy preferences,
  // but preserved intact in the codebase to re-enable whenever needed.
  // { href: "/experience", label: "Experience" },
  // { href: "/courses", label: "Courses" },
  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  const isResourcesActive =
    pathname.startsWith("/resources") || pathname.startsWith("/prompts");

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="container mx-auto px-6 max-w-7xl">
          <nav
            className={`flex items-center justify-between rounded-full px-4 py-3 md:px-6 transition-colors duration-300 ${
              scrolled
                ? "bg-white/80 backdrop-blur-md shadow-sm border border-border"
                : "bg-transparent"
            }`}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-heading font-black text-sm tracking-tighter border border-border/50 shadow-xs group-hover:scale-105 transition-transform">
                <span className="text-white">M</span>
                <span className="text-accent-blue">D</span>
              </div>
              <div className="hidden md:flex flex-col">
                <span className="font-heading font-bold text-sm tracking-tight text-primary">
                  {profile.name}
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1 bg-background/50 rounded-full p-1 border border-border/50">
              <Link
                href="/"
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  pathname === "/" ? "text-primary" : "text-secondary hover:text-primary"
                }`}
              >
                {pathname === "/" && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-white shadow-sm rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                Home
              </Link>

              <Link
                href="/about"
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  pathname === "/about" ? "text-primary" : "text-secondary hover:text-primary"
                }`}
              >
                {pathname === "/about" && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-white shadow-sm rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                About
              </Link>

              <Link
                href="/projects"
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  pathname === "/projects" ? "text-primary" : "text-secondary hover:text-primary"
                }`}
              >
                {pathname === "/projects" && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-white shadow-sm rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                Projects
              </Link>

              {/* Resources Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setResourcesDropdownOpen(true)}
                onMouseLeave={() => setResourcesDropdownOpen(false)}
              >
                <button
                  onClick={() => setResourcesDropdownOpen(!resourcesDropdownOpen)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors flex items-center gap-1.5 ${
                    isResourcesActive ? "text-primary" : "text-secondary hover:text-primary"
                  }`}
                >
                  {isResourcesActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-white shadow-sm rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span>Resources</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      resourcesDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {resourcesDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-border p-2 z-50"
                    >
                      <Link
                        href="/resources/prompts"
                        onClick={() => setResourcesDropdownOpen(false)}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
                      >
                        <div className="w-9 h-9 rounded-xl bg-accent-blue/10 text-accent-blue flex items-center justify-center shrink-0 group-hover:bg-accent-blue group-hover:text-white transition-colors">
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-heading font-bold text-xs text-primary group-hover:text-accent-blue transition-colors">
                              Prompt Library
                            </span>
                            <span className="text-[10px] font-mono text-accent-blue bg-accent-blue/10 px-1.5 py-0.5 rounded-full">
                              Interactive
                            </span>
                          </div>
                          <p className="text-[11px] text-secondary mt-0.5 leading-snug">
                            Battle-tested dynamic prompts for data, code & AI workflows.
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/contact"
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  pathname === "/contact" ? "text-primary" : "text-secondary hover:text-primary"
                }`}
              >
                {pathname === "/contact" && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-white shadow-sm rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                Contact
              </Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <div className="hidden xl:flex items-center gap-2 text-xs font-medium bg-success/10 text-success px-3 py-1.5 rounded-full border border-success/20">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                Ready To Freelance
              </div>
              <a
                href={profile.whatsapp || "https://wa.me/252611110008"}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-primary rounded-full hover:bg-emerald-600 transition-colors shadow-sm"
              >
                Quick Contact
              </a>
              <button
                className="lg:hidden p-2 text-primary"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <div className="w-6 h-0.5 bg-current mb-1.5" />
                <div className="w-6 h-0.5 bg-current" />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-white flex flex-col">
          <div className="flex items-center justify-between p-6">
            <Link href="/" className="flex items-center gap-2.5" onClick={() => setMobileMenuOpen(false)}>
              <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center font-heading font-black text-xs tracking-tighter">
                <span className="text-white">M</span>
                <span className="text-accent-blue">D</span>
              </div>
              <span className="font-heading font-bold text-lg text-primary">{profile.name}</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-primary"
              aria-label="Close menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <div className="flex flex-col px-6 pt-4 gap-5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-3xl font-heading font-bold ${
                pathname === "/" ? "text-accent-blue" : "text-primary"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-3xl font-heading font-bold ${
                pathname === "/about" ? "text-accent-blue" : "text-primary"
              }`}
            >
              About
            </Link>
            <Link
              href="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-3xl font-heading font-bold ${
                pathname === "/projects" ? "text-accent-blue" : "text-primary"
              }`}
            >
              Projects
            </Link>

            {/* Mobile Resources Section */}
            <div className="pt-2 pb-2">
              <span className="text-xs font-mono text-secondary uppercase tracking-wider block mb-2">
                Resources
              </span>
              <Link
                href="/resources/prompts"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 py-2 text-2xl font-heading font-bold text-primary hover:text-accent-blue"
              >
                <Sparkles className="w-5 h-5 text-accent-blue" />
                <span>Prompt Library</span>
                <span className="text-[10px] font-mono text-accent-blue bg-accent-blue/10 px-2 py-0.5 rounded-full ml-1">
                  New
                </span>
              </Link>
            </div>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-3xl font-heading font-bold ${
                pathname === "/contact" ? "text-accent-blue" : "text-primary"
              }`}
            >
              Contact
            </Link>
          </div>
          <div className="mt-auto p-6 pb-12">
            <a
              href={profile.whatsapp || "https://wa.me/252611110008"}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-4 text-white bg-primary rounded-full font-medium hover:bg-emerald-600 transition-colors"
            >
              Quick Contact
            </a>
          </div>
        </div>
      )}
    </>
  );
}
