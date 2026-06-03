/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Utensils, Thermometer, Droplets, Home, CheckCircle2, Sparkles, ShieldCheck } from "lucide-react";
import { FACILITIES } from "../data";

export default function Facilities() {
  // Helper to render the matching Lucide icon based on string id
  const renderIcon = (iconId: string) => {
    switch (iconId) {
      case "Utensils":
        return <Utensils className="w-8 h-8 text-[#C1331D]" />;
      case "Thermometer":
        return <Thermometer className="w-8 h-8 text-[#C1331D]" />;
      case "ShieldAlert":
        return <ShieldCheck className="w-8 h-8 text-[#C1331D]" />;
      case "Droplets":
        return <Droplets className="w-8 h-8 text-[#C1331D]" />;
      case "Home":
        return <Home className="w-8 h-8 text-[#C1331D]" />;
      default:
        return <Sparkles className="w-8 h-8 text-[#C1331D]" />;
    }
  };

  return (
    <section id="facilities" className="py-20 bg-[#FFFDF5] border-t border-[#F2E8CF] relative font-serif">
      
      {/* Decorative top soft glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FEF3C7]/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] border border-[#F2E8CF] text-xs font-bold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#C1331D]" />
            યાત્રાળુ સેવાઓ અને આરામ વ્યવસ્થા
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#8B0000] tracking-tight leading-snug">
            મંદિર પરિસરમાં ઉપલબ્ધ ઉત્તમ સેવાની સગવડો
          </h2>
          <div className="h-1 w-20 bg-[#F59E0B] mx-auto mt-4 rounded-full" />
          <p className="text-stone-600 font-serif mt-3 text-sm sm:text-base">
            અમારા ધર્મશાળા પરિસરમાં ભક્તો અને સાધકો કોઈ મુશ્કેલી વગર શાંતિપૂર્ણ આરામદાયક ધાર્મિક આરાધના કરી શકે તે હેતુથી તમામ અદ્યતન સુવિધાઓ છે.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {FACILITIES.map((fac) => (
            <div
              key={fac.id}
              className="group p-6 rounded-2xl bg-white border border-[#F2E8CF] hover:border-[#F59E0B] shadow-[0_4px_15px_rgba(139,0,0,0.01)] hover:shadow-[0_15px_30px_rgba(139,0,0,0.05)] transition-all duration-300 text-center flex flex-col justify-between items-center transform hover:-translate-y-1.5"
            >
              <div className="mb-4 p-4 rounded-full bg-[#FFFDF5] border border-[#F2E8CF] transition-colors group-hover:bg-[#FEF3C7]/20 group-hover:border-[#F59E0B]/30">
                {renderIcon(fac.icon)}
              </div>

              <div>
                <h4 className="font-serif font-bold text-[#8B0000] text-base mb-1 group-hover:text-[#C1331D] transition-colors">
                  {fac.nameName}
                </h4>
                <div className="text-[10px] font-mono text-stone-500 uppercase tracking-wider mb-3">
                  {fac.engName}
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-serif text-center">
                  {fac.description}
                </p>
              </div>

              {/* Verified Badge indicator */}
              <div className="mt-5 text-[10px] text-[#B45309] font-bold uppercase tracking-wider bg-[#FEF3C7] px-2.5 py-0.5 rounded border border-[#F2E8CF]">
                ઉપલબ્ધ સુવિધા
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Banner of Trust (Anti-AI-Slop, direct, authentic human labels) */}
        <div className="mt-16 bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#F2E8CF] text-center max-w-4xl mx-auto shadow-[0_10px_25px_rgba(139,0,0,0.03)]">
          <h4 className="font-serif font-bold text-[#8B0000] text-base sm:text-lg mb-2">
            ✨ પવિત્ર પરમાર્થ અને ઉમદા સ્થાન સંચાલન
          </h4>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-serif max-w-2xl mx-auto">
            તમામ સુવિધાઓ ચેરીટેબલ સેવા ભાવથી નહિવત આર્થિક સહયોગમાં પુરી પાડવામાં આવે છે. કોઈ પણ વધારાનો ચાર્જ કે છૂપો ખર્ચ લેવામાં આવતો નથી. તમામ ભંડોળ મંદિરના વહીવટ, લંગર અને ગરીબ કલ્યાણ પ્રવૃત્તિમાં વાપરવામાં આવે છે.
          </p>
        </div>

      </div>
    </section>
  );
}
