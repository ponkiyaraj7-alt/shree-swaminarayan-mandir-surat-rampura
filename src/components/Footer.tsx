/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Heart, Bell, ExternalLink, Sparkles } from "lucide-react";
import { playBellChime } from "../utils/audio";
import { TEMPLE_NAME, TEMPLE_LOCATION, TEMPLE_NAME_ENG } from "../data";

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  
  const handleQuickLink = (id: string) => {
    playBellChime();
    onNavClick(id);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#240A07] text-[#FEF3C7]/80 border-t-4 border-[#F59E0B] py-16 relative overflow-hidden font-serif">
      
      {/* Decorative colored strip */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C1331D] via-[#F59E0B] to-[#8B0000]" />
      
      {/* Soft sub-auric background glow */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#C1331D]/15 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Col 1: Temple info, address, sacred values */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div 
                onClick={() => handleQuickLink("hero")}
                className="p-2 rounded-full bg-[#FEF3C7]/10 border border-[#F59E0B]/50 text-[#F59E0B] cursor-pointer hover:bg-[#FEF3C7]/20 transition-all font-serif"
              >
                <Bell className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-[#FFFDF5] text-base sm:text-lg tracking-wide">
                  {TEMPLE_NAME}
                </h4>
                <span className="text-[10px] font-mono tracking-wider font-bold uppercase text-[#FEF3C7]/40">
                  {TEMPLE_NAME_ENG}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#FFFDF5]/70 leading-relaxed font-serif">
              શ્રી સ્વામિનારાયણ ભગવાનના દિવ્ય સંસ્કારો, શાંત જીવનશૈલી અને ઉચ્ચ સદાચારના પાવન ઉપદેશોના પ્રસાર અર્થે સુરત રામપુરામાં ધર્મ, ભક્તિ અને સેવાની અવિરત ગંગા.
            </p>

            <div className="text-xs text-[#FEF3C7]/60 leading-relaxed font-serif">
              📍 <strong className="text-[#F59E0B]">સ્થળ:</strong> {TEMPLE_LOCATION}
            </div>
          </div>

          {/* Col 2: Quick navigation links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-[#FFFDF5] uppercase tracking-wider border-l-2 border-[#F59E0B] pl-2.5">
              ઝડપી લિંક્સ (Navigation)
            </h4>
            
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {[
                { id: "hero", label: "મુખ્ય પૃષ્ઠ (Welcome)" },
                { id: "about", label: "મંદિર પરીચય અને આરતી" },
                { id: "darshan", label: "વર્ચ્યુઅલ દર્શન ખંડ" },
                { id: "rooms", label: "યાત્રી ઉતારો અને રૂમ બુકિંગ" },
                { id: "facilities", label: "સેવા સુવિધાઓ પરિસર" },
                { id: "contact", label: "રૂટ લાઈન અને નકશો" }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    id={`footer-link-${link.id}`}
                    onClick={() => handleQuickLink(link.id)}
                    className="text-[#FEF3C7]/70 hover:text-[#F59E0B] cursor-pointer flex items-center gap-1 transition-colors hover:translate-x-1 duration-150 text-left"
                  >
                    <span>•</span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Useful reference and official citations */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-[#FFFDF5] uppercase tracking-wider border-l-2 border-[#F59E0B] pl-2.5">
              સત્તાવાર સંબંધો
            </h4>
            <p className="text-xs text-[#FEF3C7]/70 leading-relaxed font-serif">
              આ વેબસાઈટ સુરત રામપુરાના સ્વામિનારાયણ મંદિરના હરિભક્તો અને પ્રવાસીઓને સાચી માહિતી, સુવિધાઓ અને સગવડભરી રૂમ બુકિંગ વ્યવસ્થા પૂરી પાડવા માટે કાર્યરત છે.
            </p>

            <div className="bg-[#41110B] border border-[#F59E0B]/30 p-4 rounded-xl space-y-2 text-xs">
              <div className="text-[#FEF3C7]/50 font-bold uppercase tracking-wider">સંદર્ભ લિંક (Source Link)</div>
              <a
                href="https://yatradham.org/surat-rampura-shree-swaminarayan-mandir.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F59E0B] hover:text-[#FEF3C7] hover:underline flex items-center gap-1 cursor-pointer break-all font-bold"
              >
                YatraDham Surat Rampura Mandir
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </div>

        </div>

        {/* Traditional Center Emblem */}
        <div className="my-10 flex items-center justify-center gap-4">
          <div className="h-px bg-white/10 flex-grow" />
          <div className="relative animate-spin duration-[15s]">
            <Sparkles className="w-5 h-5 text-[#F59E0B]/40" />
          </div>
          <div className="h-px bg-white/10 flex-grow" />
        </div>

        {/* Bottom copyright segment */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FEF3C7]/40">
          <div>
            © {currentYear} Shree Swaminarayan Mandir, Rampura, Surat. સર્વાધિકાર સુરક્ષિત.
          </div>
          <div className="flex items-center gap-1 text-[#FEF3C7]/50">
            <span>શ્રદ્ધા અને ભક્તિથી વિનમ્ર રજૂઆત</span>
            <Heart className="w-3.5 h-3.5 text-[#C1331D] fill-[#C1331D] animate-pulse" />
            <span>દ્વારા ગરવી ગુજરાત મંડળ</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
