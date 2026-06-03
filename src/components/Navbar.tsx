/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Menu, X, Bell, Sparkles } from "lucide-react";
import { startSpiritualDrone, stopSpiritualDrone, playBellChime } from "../utils/audio";
import { TEMPLE_NAME } from "../data";

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDronePlaying, setIsDronePlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDrone = () => {
    if (isDronePlaying) {
      stopSpiritualDrone();
      setIsDronePlaying(false);
    } else {
      startSpiritualDrone();
      setIsDronePlaying(true);
      playBellChime(); // subtle feedback chiming the bell
    }
  };

  const navItems = [
    { id: "hero", label: "મુખ્ય પૃષ્ઠ" },
    { id: "about", label: "મંદિર પરિચય" },
    { id: "darshan", label: "દિવ્ય દર્શન અને આરતી" },
    { id: "rooms", label: "રૂમ અને ઉતારો" },
    { id: "facilities", label: "સેવા સુવિધાઓ" },
    { id: "contact", label: "માર્ગ અને સંપર્ક" },
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  return (
    <header
      id="temple-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FFFDF5]/95 backdrop-blur-md shadow-md border-b border-[#F2E8CF] py-2.5"
          : "bg-gradient-to-b from-[#8B0000]/60 to-transparent py-4 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Name */}
          <div 
            onClick={() => handleItemClick("hero")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className={`p-2 rounded-full border transition-all duration-300 ${
              scrolled 
                ? "bg-[#C1331D] border-[#F2E8CF] text-white shadow-md" 
                : "bg-[#C1331D]/20 border-[#F59E0B]/50 text-[#F59E0B]"
            }`}>
              <Bell className="w-5 h-5 animate-swing group-hover:rotate-12 transition-transform" />
            </div>
            
            <div>
              <div className={`font-serif font-bold text-sm sm:text-base tracking-wide flex items-center gap-1 ${
                scrolled ? "text-[#8B0000]" : "text-white"
              }`}>
                {TEMPLE_NAME}
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B] animate-pulse hidden sm:inline" />
              </div>
              <div className={`text-[10px] font-mono tracking-wider font-medium uppercase ${
                scrolled ? "text-[#B45309]" : "text-stone-300"
              }`}>
                Surat, Rampura • Nagoriwad
              </div>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  id={`nav-btn-${item.id}`}
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-serif font-medium transition-all cursor-pointer ${
                    scrolled
                      ? isActive
                        ? "bg-[#FEF3C7] text-[#8B0000] font-bold border-b-2 border-[#C1331D]"
                        : "text-[#2D2D2D] hover:bg-[#FCF9F0] hover:text-[#C1331D]"
                      : isActive
                        ? "bg-white/15 text-[#F59E0B] font-bold border-b-2 border-[#F59E0B]"
                        : "text-stone-100 hover:bg-white/10 hover:text-[#F59E0B]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Interactive controls & Traditional Accent */}
          <div className="flex items-center gap-3">
            
            {/* Meditative Drone Control */}
            <button
              id="btn-drone-sound"
              onClick={toggleDrone}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer border shadow-sm transition-all duration-500 ${
                isDronePlaying
                  ? "bg-gradient-to-r from-[#F59E0B] to-[#C1331D] text-white border-[#F59E0B] animate-pulse"
                  : scrolled
                    ? "bg-[#FCF9F0] text-[#2D2D2D] border-[#F2E8CF] hover:bg-[#FEF3C7]"
                    : "bg-black/40 text-stone-200 border-stone-700 hover:bg-white/10"
              }`}
              title={isDronePlaying ? "ભક્તિ અવાજ બંધ કરો" : "દિવ્ય ભક્તિ નાદ (રૂમમાં ધૂન પ્રગટાવો)"}
            >
              {isDronePlaying ? (
                <>
                  <Volume2 className="w-4 h-4 text-white animate-bounce" />
                  <span className="hidden sm:inline">નાદ ચાલુ છે</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-stone-400" />
                  <span className="hidden sm:inline">દિવ્ય નાદ</span>
                </>
              )}
            </button>

            {/* Language Selection display */}
            <span className={`text-[10px] sm:text-xs font-semibold px-2 py-1 rounded-md border ${
              scrolled 
                ? "bg-[#FEF3C7] border-[#F2E8CF] text-[#B45309]" 
                : "bg-white/10 border-white/20 text-white"
            }`}>
              ગુજરાતી (GJ)
            </span>

            {/* Mobile menu button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-1.5 rounded-lg border transition-colors ${
                scrolled
                  ? "hover:bg-[#FCF9F0] border-[#F2E8CF] text-[#2D2D2D]"
                  : "hover:bg-white/10 border-white/20 text-white"
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu panel */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#FFFDF5] border-b border-[#F2E8CF] shadow-xl overflow-hidden animate-fadeIn py-3">
          <div className="px-4 pt-1 pb-3 space-y-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  id={`mobile-nav-${item.id}`}
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-serif font-medium transition-all ${
                    isActive
                      ? "bg-[#FEF3C7] text-[#8B0000] font-bold border-l-4 border-[#C1331D]"
                      : "text-[#2D2D2D] hover:bg-[#FCF9F0] hover:text-[#C1331D]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
