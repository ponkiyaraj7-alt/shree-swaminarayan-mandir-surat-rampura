/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ArrowRight, Sparkles, Clock, Flame, ShieldAlert, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { playBellChime } from "../utils/audio";
import { TEMPLE_NAME, TEMPLE_NAME_ENG, TEMPLE_LOCATION } from "../data";

interface HeroProps {
  onNavClick: (sectionId: string) => void;
}

export default function Hero({ onNavClick }: HeroProps) {
  const [istInfo, setIstInfo] = useState({
    greeting: "જય સ્વામિનારાયણ",
    status: "ખુલ્લું છે",
    statusColor: "bg-emerald-600 text-emerald-50 border-emerald-400",
    curEvent: "મંદિરમાં દિવ્ય મંગળા દર્શન ચાલુ છે.",
    timeString: "00:00"
  });

  const [floatingDiyas, setFloatingDiyas] = useState<{ id: number; left: number; top: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate some elegant floating diya coordinates
    const diyas = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 90 + 5,
      top: Math.random() * 60 + 20,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10
    }));
    setFloatingDiyas(diyas);

    // Dynamic clock
    const updateTime = () => {
      const now = new Date();
      // Add 5.5 hours to compute IST from UTC
      const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
      const istTime = new Date(utcTime + (330 * 60000));
      
      const hours = istTime.getHours();
      const minutes = istTime.getMinutes();
      const formattedTime = `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")} IST`;

      let greeting = "જય સ્વામિનારાયણ";
      if (hours >= 4 && hours < 11) {
        greeting = "શુભ પ્રભાત • જય સ્વામિનારાયણ";
      } else if (hours >= 11 && hours < 15) {
        greeting = "શુભ આધ્યાહ્ન • જય સ્વામિનારાયણ";
      } else if (hours >= 15 && hours < 19) {
        greeting = "શુભ સાંજ • જય સ્વામિનારાયણ";
      } else {
        greeting = "શુભ રાત્રિ • જય સ્વામિનારાયણ";
      }

      const decimalTime = hours + minutes / 60;
      let status = "બંધ છે (દર્શન હાલ સુલભ નથી)";
      let statusColor = "bg-stone-800 text-stone-300 border-stone-700";
      let curEvent = "પ્રભુ શયનમ વિધિ (બપોર વિશ્રામ સમય)";

      if (decimalTime >= 5.5 && decimalTime < 12.25) {
        status = "આશાશ્વત દિવ્ય દર્શન ખુલ્લા છે ✨";
        statusColor = "bg-emerald-600 text-white border-emerald-500 shadow-emerald-500/10";
        curEvent = "સવારના દ્વ્ય શણગાર દર્શન તથા પૂજાવિધિ સુરક્ષિત ચાલુ છે.";
      } else if (decimalTime >= 12.25 && decimalTime < 16.0) {
        status = "બપોર વિશ્રામ બંધ સમય 💤";
        statusColor = "bg-amber-600 text-amber-50 border-amber-400";
        curEvent = "રાજભોગ સેવા સંપન્ન થયેલ છે, પટ સાંજે ૪:૦૦ કલાકે પુનઃ ખુલશે.";
      } else if (decimalTime >= 16.0 && decimalTime < 20.5) {
        status = "દિવ્ય દર્શન ખુલ્લા છે ✨";
        statusColor = "bg-emerald-600 text-white border-emerald-500 shadow-emerald-500/10";
        curEvent = "સાંજના સુંદર સંધ્યા દર્શન ચાલુ છે, રાત્રે ૮:૩૦ સુધી પધારવા આમંત્રણ.";
      } else {
        status = "પટ બિરાજે છે (દર્શન બંધ)";
        statusColor = "bg-rose-950 text-rose-300 border-rose-800";
        curEvent = "શરીર વિશ્રામ શયન આરતી રાત્રે ૮:૧૫ એ સંપન્ન થઈ છે, પ્રભુ વિશ્રામમાં છે.";
      }

      setIstInfo({ greeting, status, statusColor, curEvent, timeString: formattedTime });
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleHeroCTA = (targetId: string) => {
    playBellChime();
    onNavClick(targetId);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-stone-950 overflow-hidden pt-16"
    >
      {/* Immersive 3D-feeling Parallax Hero Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/40 via-stone-950 to-stone-950 z-10" />
        <img
          src="https://cdn.yatradham.org/media/catalog/product/u/n/unnamed_2__2_1.jpg"
          alt="Swaminarayan Mandir Architecture"
          className="w-full h-full object-cover opacity-40 object-center mix-blend-luminosity transform scale-105 image-enhance"
          referrerPolicy="no-referrer"
        />
        
        {/* Soft elegant warm vertical light beam behind content */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 sm:w-[500px] h-96 sm:h-[600px] bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />
      </div>

      {/* Floating Sparkling particles & diya shadows (3D depth feeling) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {floatingDiyas.map((diya) => (
          <div
            key={diya.id}
            className="absolute rounded-full w-2 sm:w-3.5 h-2 sm:h-3.5 bg-gradient-to-r from-amber-400 via-orange-500 to-red-600 filter blur-[1.5px] opacity-40"
            style={{
              left: `${diya.left}%`,
              top: `${diya.top}%`,
              animation: `floatUp ${diya.duration}s ease-in-out infinite`,
              animationDelay: `${diya.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Traditional Indian Arch Motif Border Decor (using SVG background patterns safely) */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-stone-950 to-transparent pointer-events-none z-20" />
      
      {/* Content wrapper with smooth motion loading */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10 pb-16">
        
        {/* Tilak U-Shape / Chandlo traditional header element */}
        <div className="flex justify-center mb-6">
          <div className="relative flex items-center flex-col animate-bounce duration-5000">
            <div className="w-10 h-10 border-4 border-t-0 border-[#F59E0B] rounded-b-full flex items-center justify-center">
              <div className="w-3.5 h-3.5 bg-[#C1331D] rounded-full" />
            </div>
          </div>
        </div>

        {/* Dynamic IST Greeting and Timer Badge */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2 rounded-full bg-[#8B0000]/60 border border-[#F2E8CF]/30 text-[#F59E0B] text-xs sm:text-sm font-semibold mb-6 shadow-lg backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-[#F59E0B] animate-spin" />
          <span>{istInfo.greeting}</span>
          <span className="text-[#F59E0B]/40">|</span>
          <span className="flex items-center gap-1 font-mono text-stone-200">
            <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
            {istInfo.timeString}
          </span>
        </div>

        {/* Primary Traditional Majestic Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF5] via-[#FEF3C7] to-[#F59E0B] leading-tight heading-display">
          પરમ શાંતિ અને ભક્તિ નું પાવન ધામ
        </h1>
        
        {/* Subtle subheader pointing to Rampura, Surat Swaminarayan Mandir */}
        <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#FEF3C7] mt-2 tracking-wide">
          {TEMPLE_NAME}
        </h2>
        <p className="text-[11px] sm:text-xs font-mono text-stone-300 uppercase tracking-widest mt-1">
          {TEMPLE_NAME_ENG}
        </p>

        <p className="max-w-2xl mx-auto text-sm sm:text-lg text-stone-200 mt-4 leading-relaxed font-serif font-light">
          સુરતના રામપુરા વિસ્તારમાં નગોરીવાડ ખાતે બિરાજમાન ભગવાન શ્રી સ્વામિનારાયણ ના ચરણોમાં પધારો. અહીં પરમ શાંતિ, આધ્યાત્મિક જાગૃતિ અને સુરક્ષિત રહેવા-જમવાની (ધર્મશાળા અને ભોજનશાળા) દિવ્ય અને ભવ્ય સગવડો ઉપલબ્ધ છે.
        </p>

        {/* Live Timing Status Widget */}
        <div className="max-w-xl mx-auto mt-8 p-4 rounded-xl border bg-black/50 border-[#F2E8CF]/25 shadow-xl backdrop-blur-md">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${istInfo.statusColor}`}>
                {istInfo.status}
              </span>
              <div>
                <div className="text-stone-300 text-[10px] uppercase font-mono tracking-wider">મંદિર હાલનો સમયાવલી વિગત:</div>
                <div className="text-stone-100 text-xs sm:text-sm font-medium leading-tight">{istInfo.curEvent}</div>
              </div>
            </div>
            
            <button
              id="btn-timings-view"
              onClick={() => handleHeroCTA("about")}
              className="w-full sm:w-auto px-3.5 py-1.5 rounded bg-[#8B0000] hover:bg-[#C1331D] text-[#FFFDF5] text-xs font-medium uppercase tracking-wider border border-[#F59E0B]/40 text-center transition-colors cursor-pointer"
            >
              સમયપત્રક પર્ણાવલી
            </button>
          </div>
        </div>

        {/* Interactive action button CTA bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 font-serif">
          <button
            id="cta-virtual-aarti"
            onClick={() => handleHeroCTA("darshan")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#C1331D] to-[#8B0000] text-white font-bold hover:brightness-110 active:scale-95 transition-all text-sm tracking-wide shadow-xl shadow-[#8B0000]/30 cursor-pointer border border-[#F59E0B]/50"
          >
            <Flame className="w-4 h-4 text-[#FEF3C7] animate-pulse" />
            દિવ્ય આરતી અને આરતી દર્શન
          </button>

          <button
            id="cta-room-booking"
            onClick={() => handleHeroCTA("rooms")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold transition-all border border-stone-300 text-sm tracking-wide active:scale-95 cursor-pointer"
          >
            યાત્રી નિવાસ - રૂમ બુકિંગ
            <ArrowRight className="w-4 h-4 text-stone-200 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Live system indicators that align with anti-slop rules (Keep modest and authentic) */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 mt-10 text-stone-200 text-xs font-serif">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />
            <span>મંદિર સંચાલિત શુદ્ધ ભોજનશાળા ઉપલબ્ધ</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />
            <span>એસી અને નોન-એસી સંત નિવાસ શૈલી રૂમ</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />
            <span>બહુસ્તરીય CCTV અને પાર્કિંગ સુરક્ષા વ્યવસ્થા</span>
          </div>
        </div>

      </div>

      {/* Embedded Floating Diya Animation styles */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) scale(0.95);
            opacity: 0.1;
          }
          50% {
            opacity: 0.5;
            transform: translateY(-25px) scale(1.1) rotate(10deg);
          }
          100% {
            transform: translateY(-50px) scale(0.95);
            opacity: 0.1;
          }
        }
        @keyframes swing {
          0% { transform: rotate(0); }
          50% { transform: rotate(15deg); }
          100% { transform: rotate(0); }
        }
        .animate-swing {
          transform-origin: top center;
          animation: swing 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
