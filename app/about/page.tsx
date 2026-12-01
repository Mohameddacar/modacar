"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { MapPin, CheckCircle2, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-7xl">
          
          <div className="mb-16 max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-primary mb-6"
            >
              A Continuous Journey of Learning, Building and Improving
            </motion.h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            
            {/* Left Column: Portrait & Stats */}
            <div className="lg:col-span-5 space-y-8">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full aspect-[4/5] bg-gray-100 rounded-3xl overflow-hidden relative"
              >
                <Image
                  src="/images/mohamed-dacar-suit.jpg"
                  alt="Mohamed Dacar — AI Engineer Specialist, Software Engineer and Somali Tech Content Creator in Mogadishu, Somalia"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </motion.div>

              <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
                <h3 className="font-heading font-bold text-lg mb-6 border-b border-border pb-4">Snapshot</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-secondary">
                    <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{profile.location}</span>
                  </li>
                  <li className="flex items-start gap-3 text-secondary">
                    <span className="w-5 h-5 flex items-center justify-center font-bold text-primary shrink-0">AI</span>
                    <span>{profile.role}</span>
                  </li>
                  <li className="flex items-start gap-3 text-secondary">
                    <span className="w-5 h-5 flex items-center justify-center font-bold text-primary shrink-0">CS</span>
                    <span>{profile.degree} — {profile.almaMater}</span>
                  </li>
                  <li className="flex items-start gap-3 text-secondary">
                    <span className="w-5 h-5 flex items-center justify-center font-bold text-primary shrink-0">AA</span>
                    <span>{profile.stats.languages}</span>
                  </li>
                </ul>
                <div className="mt-8 pt-6 border-t border-border">
                  <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-secondary mb-3">
                    Connect & Follow
                  </h4>
                  <div className="flex flex-col gap-2.5">
                    {/* YouTube */}
                    <a
                      href={profile.youtube}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-2xl border border-border hover:border-red-500/40 hover:bg-red-50/30 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                          </svg>
                        </div>
                        <div>
                          <div className="text-xs font-heading font-bold text-primary group-hover:text-red-600 transition-colors">YouTube</div>
                          <div className="text-[11px] text-secondary">@mohameddacar0</div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-secondary group-hover:text-red-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>

                    {/* Facebook */}
                    <a
                      href={profile.facebook}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-2xl border border-border hover:border-blue-600/40 hover:bg-blue-50/30 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shrink-0 shadow-xs">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                          </svg>
                        </div>
                        <div>
                          <div className="text-xs font-heading font-bold text-primary group-hover:text-[#1877F2] transition-colors">Facebook</div>
                          <div className="text-[11px] text-secondary">mohameddacar.mohumed</div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-secondary group-hover:text-[#1877F2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>

                    {/* TikTok */}
                    <a
                      href={profile.tiktok}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-2xl border border-border hover:border-black/40 hover:bg-gray-50 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center shrink-0 shadow-xs">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.27 6.27 0 0 0 1.91-4.46v-7.14a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.91.04z"/>
                          </svg>
                        </div>
                        <div>
                          <div className="text-xs font-heading font-bold text-primary group-hover:text-black transition-colors">TikTok</div>
                          <div className="text-[11px] text-secondary">@engdacar0</div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-secondary group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>

                    {/* Telegram */}
                    <a
                      href={profile.telegram}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-2xl border border-border hover:border-[#229ED9]/40 hover:bg-sky-50/30 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#229ED9] text-white flex items-center justify-center shrink-0 shadow-xs">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                          </svg>
                        </div>
                        <div>
                          <div className="text-xs font-heading font-bold text-primary group-hover:text-[#229ED9] transition-colors">Telegram</div>
                          <div className="text-[11px] text-secondary">@dacarcreatives</div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-secondary group-hover:text-[#229ED9] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Bio & Principles */}
            <div className="lg:col-span-7">
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="max-w-none mb-16 space-y-10"
              >
                <p className="text-2xl font-serif text-primary leading-relaxed">
                  {profile.fullBio}
                </p>

                <div className="space-y-8 border-t border-border pt-8">
                  {profile.encyclopedicSections.map((section) => (
                    <section key={section.heading} className="space-y-3">
                      <h2 className="text-2xl font-heading font-bold text-primary">
                        {section.heading}
                      </h2>
                      <p className="text-base md:text-lg text-secondary leading-relaxed">
                        {section.body}
                      </p>
                    </section>
                  ))}
                </div>
              </motion.article>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h2 className="text-3xl font-heading font-bold text-primary mb-8">
                  Professional Principles
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {profile.principles.map((principle, idx) => (
                    <div 
                      key={idx}
                      className="bg-white p-6 rounded-2xl border border-border hover:border-accent-blue/50 transition-colors shadow-sm"
                    >
                      <CheckCircle2 className="w-8 h-8 text-accent-blue mb-4" />
                      <p className="font-medium text-primary">{principle}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
            
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
