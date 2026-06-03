/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Info, Clock, MapPin, Calendar, HeartHandshake, Sparkles } from "lucide-react";
import { TEMPLE_NAME, TEMPLE_LOCATION, TEMPLE_TIMINGS, DAILY_SHLOKA } from "../data";

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#FFFDF5] border-t border-[#F2E8CF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-xs font-bold uppercase tracking-wider mb-3 border border-[#F2E8CF]">
            <Info className="w-3.5 h-3.5 text-[#C1331D]" />
            પાવન મંદિર ઇતિહાસ અને પરિચય
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#8B0000] tracking-tight leading-snug">
            શ્રી સ્વામિનારાયણ મંદિર, રામપુરા (સુરત)
          </h2>
          <div className="h-1 w-20 bg-[#F59E0B] mx-auto mt-4 rounded-full" />
          <p className="text-stone-600 font-serif mt-3 text-sm sm:text-base">
            શ્રી સ્વામિનારાયણ મંદિર, રામપુરા, સુરત એ લાખો હરિભક્તોની આસ્થાનું કેન્દ્રબિંદુ અને આધ્યાત્મિક આશ્રયસ્થાન છે.
          </p>
        </div>

        {/* 2-Column Split Content and Daily Shloka */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Main Info Box */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#F2E8CF] shadow-sm">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#C1331D] flex items-center gap-2 mb-4">
                <Sparkles className="w-5.5 h-5.5 text-[#F59E0B]" />
                આધ્યાત્મિક વાતાવરણ અને ભક્તિ સગવડ
              </h3>
              
              <p className="text-stone-700 leading-relaxed font-serif text-sm sm:text-base">
                ગુજરાતના ઐતિહાસિક અને પ્રખ્યાત શહેર સુરતના હાર્દ સમાન <strong>રામપુરા ના નગોરીવાડ</strong> વિસ્તારમાં આ પવિત્ર સ્વામિનારાયણ મંદિર આવેલું છે. શાંત, પવિત્ર અને સુરક્ષિત વાતાવરણ વચ્ચે ઘેરાયેલા આ મંદિરમાં પ્રતિદિન આધ્યાત્મિક સેવાઓ મૂર્તિમાન સ્વરૂપે ઉજવાય છે.
              </p>
              
              <p className="text-stone-700 leading-relaxed font-serif text-sm sm:text-base mt-4">
                યાત્રિકો, હરિભક્તો અને સાધકો માટે સુઘડ આવાસની અદભૂત સગવડ છે. મંદિરમાં ભોજનપ્રસાદ મળી રહે તેવી સ્વચ્છ ભોજનશાળા, ચોવીસ કલાક પીવાનું ઠંડુ પાણી, સુરક્ષા અને બગીચાની સુંદર શાંતિ છે જે હૃદયમાં ભક્તિભાવ જગાડે છે.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FFFDF5] border border-[#F2E8CF]">
                  <div className="p-2 rounded-lg bg-[#F59E0B] text-white mt-0.5 shadow-sm">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-[#2D2D2D] text-sm">ઉત્સવો અને સભાઓ</h4>
                    <p className="text-xs text-stone-600 mt-1">પ્રતિ રવિવારે ભક્તિ સભા, એકાદશી ઉત્સવ અને વાર્ષિક મહોત્સવો ધામધૂમથી યોજાય છે.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FFFDF5] border border-[#F2E8CF]">
                  <div className="p-2 rounded-lg bg-[#C1331D] text-white mt-0.5 shadow-sm">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-[#2D2D2D] text-sm">ભક્તિ અને સેવાભાવ</h4>
                    <p className="text-xs text-stone-600 mt-1">પૂજ્ય સંતો અને સ્વયંસેવકો દ્વારા યાત્રાળુઓ પ્રત્યે ઉદારતા અને સન્માન પૂર્વક આતિથ્ય સત્કાર થાય છે.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Daily Sanskrit Thought Card (Premium typography centered) */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#8B0000] to-[#C1331D] text-white border border-[#F59E0B]/35 shadow-lg text-center flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F59E0B]/10 rounded-full blur-2xl flex pointer-events-none" />
              <span className="text-[10px] font-mono tracking-widest uppercase font-semibold text-[#FEF3C7]">Daily Devotional Slok • દૈનિક સુવિચાર</span>
              <p className="text-lg sm:text-xl font-serif font-extrabold italic text-[#FEF3C7] tracking-wide mt-3 leading-relaxed">
                {DAILY_SHLOKA.sanskrit}
              </p>
              <p className="text-stone-100 text-xs sm:text-sm max-w-md mx-auto leading-relaxed mt-4 font-serif font-light">
                "{DAILY_SHLOKA.gujarati}"
              </p>
              <div className="mt-4 text-[10px] text-[#FEF3C7]/80 font-bold tracking-wider font-serif">
                — {DAILY_SHLOKA.author}
              </div>
            </div>

          </div>

          {/* Timings Table Box */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#F2E8CF] shadow-sm h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-serif font-bold text-[#8B0000] flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-[#C1331D] animate-pulse" />
                  મંદિર આરતી અને દર્શન સમયાવલી
                </h3>
                <div className="h-0.5 w-12 bg-[#F59E0B] mb-6" />

                {/* Main Gate Gates times */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center py-2 border-b border-stone-100 text-sm font-serif">
                    <span className="text-stone-600">મુખ્ય પ્રવેશદ્વાર ખુલવાનો સમય:</span>
                    <strong className="text-[#8B0000] font-bold">{TEMPLE_TIMINGS.doorsOpen}</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-stone-100 text-sm font-serif">
                    <span className="text-stone-600">શણગાર દર્શન સમય:</span>
                    <strong className="text-[#2D2D2D] font-bold">{TEMPLE_TIMINGS.shangarDarshan}</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-stone-100 text-sm font-serif">
                    <span className="text-stone-600">બપોર થાળ વિશ્રામ (બંધ):</span>
                    <strong className="text-stone-500 font-medium italic">{TEMPLE_TIMINGS.restPeriod}</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-stone-100 text-sm font-serif">
                    <span className="text-stone-600">સાંજ ના દિવ્ય દર્શન સમય:</span>
                    <strong className="text-[#2D2D2D] font-bold">{TEMPLE_TIMINGS.eveningDarshan}</strong>
                  </div>
                </div>

                <div className="bg-[#FEF3C7]/30 p-4 rounded-xl border border-[#F2E8CF]">
                  <h4 className="text-xs font-bold text-[#B45309] uppercase tracking-wider mb-2 font-mono">પંચાયતન વિશેષ દૈનિક આરતી સમય:</h4>
                  <div className="divide-y divide-[#F2E8CF]/40">
                    {TEMPLE_TIMINGS.aaratiTimes.map((aarati, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2 text-xs sm:text-sm font-serif">
                        <span className="text-stone-700 font-medium flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C1331D]" />
                          {aarati.name}
                        </span>
                        <strong className="text-[#8B0000] font-bold">{aarati.time}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 p-3 rounded-lg bg-[#FCF9F0] text-[#2D2D2D] border border-[#F2E8CF] text-xs font-serif shadow-sm">
                <MapPin className="w-5 h-5 text-[#C1331D] shrink-0 mt-0.5" />
                <span>
                  <strong>સરનામું:</strong> {TEMPLE_LOCATION}. દર્શન ઉત્સવો અને પંચાંગ વિધિ માટે આ પવિત્ર સ્થાને બધાનું હાર્દિક સ્વાગત છે.
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
