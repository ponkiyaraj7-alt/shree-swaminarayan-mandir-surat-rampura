/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { MapPin, Phone, Mail, Navigation, MessageSquare, ClipboardCheck, ArrowRight, Sparkles, Send, ShieldCheck } from "lucide-react";
import { TEMPLE_NAME, TEMPLE_LOCATION, TEMPLE_LOCATION_ENG } from "../data";
import { Inquiry } from "../types";
import { playBellChime } from "../utils/audio";

export default function ContactReach() {
  const [inquiryForm, setInquiryForm] = useState<Inquiry>({
    fullName: "",
    phone: "",
    email: "",
    messageType: "booking",
    message: ""
  });
  
  const [submittedInquiries, setSubmittedInquiries] = useState<any[]>([]);
  const [showInquiryReceipt, setShowInquiryReceipt] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setInquiryForm({
      ...inquiryForm,
      [e.target.name]: e.target.value
    });
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryForm.fullName || !inquiryForm.phone) {
      alert("કૃપા કરીને આપનું નામ અને મોબાઇલ નંબર અવશ્ય ભરો.");
      return;
    }

    playBellChime();

    const inquiryDetails = {
      ...inquiryForm,
      id: "INQ-" + Math.floor(1000 + Math.random() * 9000),
      timestamp: new Date().toLocaleString("gu-IN")
    };

    setSubmittedInquiries([inquiryDetails, ...submittedInquiries]);
    setShowInquiryReceipt(true);

    // reset form
    setInquiryForm({
      fullName: "",
      phone: "",
      email: "",
      messageType: "booking",
      message: ""
    });

    setTimeout(() => {
      setShowInquiryReceipt(false);
    }, 8000);
  };

  // Safe Google Maps external deep link to actual Surat Rampura Shree Swaminarayan Mandir
  const handleOpenMaps = () => {
    playBellChime();
    const query = encodeURIComponent("Shree Swaminarayan Mandir, Nagoriwad Main Rd, Nagoriwad, Rampura, Surat, Gujarat 395003");
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank");
  };

  return (
    <section id="contact" className="py-20 bg-[#FFFDF5] border-t border-[#F2E8CF] font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] border border-[#F2E8CF] text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#C1331D]" />
            રૂટ ગાઈડ અને પૂછપરછ કેન્દ્ર
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#8B0000] tracking-tight leading-snug">
            સરનામું, રસ્તો અને સંપર્ક માહિતી
          </h2>
          <div className="h-1 w-20 bg-[#F59E0B] mx-auto mt-4 rounded-full" />
          <p className="text-stone-600 mt-3 text-sm sm:text-base">
            સુરત રેલ્વે સ્ટેશનથી અત્યંત નજીક રામપુરા વિસ્તારમાં મંદિર આવેલું હોવાથી આપ બસ અથવા ઓટો દ્વારા સરળતાથી પહોંચી શકો છો.
          </p>
        </div>

        {/* 2-Column Split Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Column 1: Map layout, coordinates, and transportation */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            
            {/* Real location card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#F2E8CF] premium-shadow">
              <h3 className="text-lg font-bold text-[#8B0000] font-serif mb-6 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-[#C1331D] animate-pulse" />
                મંદિર ચોક્કસ સ્થળ અને સંપર્ક સૂત્રો
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-5 h-5 text-[#C1331D] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-stone-500 font-bold">સંપૂર્ણ સરનામું (Address):</span>
                    <p className="text-[#2D2D2D] font-bold mt-0.5">{TEMPLE_LOCATION}</p>
                    <p className="text-xs text-stone-500 font-mono italic">{TEMPLE_LOCATION_ENG}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <Phone className="w-5 h-5 text-[#C1331D] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-stone-500 font-bold">ટેલિફોન / પૂછપરછ હેલ્પલાઇન:</span>
                    <p className="text-[#2D2D2D] font-bold mt-0.5 font-mono">+૯૧ ૨૬૧ ૨૪૩૮૪૯૬ / +૯૧ ૯૮૨૫૧ ૫૧૫૯૧</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <Mail className="w-5 h-5 text-[#C1331D] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-stone-500 font-bold">સત્તાવાર ઇમેઇલ આઈડી:</span>
                    <p className="text-[#2D2D2D] font-bold mt-0.5 font-mono">info@rampuraswaminarayanmandir.org</p>
                  </div>
                </div>
              </div>

              {/* Dynamic responsive Interactive Map card overlay */}
              <div className="mt-6 rounded-xl border-2 border-[#F2E8CF] overflow-hidden relative group">
                <div className="absolute inset-0 bg-stone-900/60 flex flex-col items-center justify-center p-4 text-center z-10 transition-opacity">
                  <MapPin className="w-10 h-10 text-[#C1331D] animate-bounce mb-2" />
                  <span className="text-white text-sm font-bold">ગૂગલ મેપ્સ નકશો (Google Maps Integration)</span>
                  <p className="text-stone-300 text-[11px] max-w-xs mt-1">રીઅલ-ટાઇમ માર્ગ શોધવા માટે ગૂગલ મેપ ખોલો.</p>
                  <button
                    id="btn-open-google-maps"
                    onClick={handleOpenMaps}
                    className="mt-4 px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold text-xs uppercase tracking-wide cursor-pointer transition-transform duration-200 active:scale-95 flex items-center gap-1.5 shadow-md border-0"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    નકશો જુઓ (Open Route)
                  </button>
                </div>
                
                {/* Simulated map rendering background */}
                <img
                  src="https://cdn.yatradham.org/media/catalog/product/s/h/shree_swaminarayan_mandir_surat_rampura.jpg"
                  alt="City Map Mock"
                  className="w-full h-44 object-cover filter blur-[2px]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* How to Reach Travel Guides */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#FEF3C7]/20 border border-[#F2E8CF] shadow-inner">
              <h3 className="text-sm font-bold text-[#B45309] font-serif mb-4 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4.5 h-4.5 text-[#C1331D]" />
                કેવી રીતે પહોંચવું (How to Reach Info)
              </h3>
              
              <div className="space-y-3.5 text-xs sm:text-sm text-stone-700">
                <div className="flex gap-2">
                  <span className="font-bold text-[#8B0000] shrink-0">🚂 ટ્રેન દ્વારા (By Train):</span>
                  <span><strong>સુરત રેલ્વે સ્ટેશન (Surat Junction)</strong> માત્ર ૨ કિલોમીટર દૂર છે, જ્યાંથી આસાનીથી ઓટો-રિક્ષા અને સિટી બસ મળી રહે છે.</span>
                </div>
                <div className="flex gap-2 pt-2 border-t border-[#F2E8CF]/40">
                  <span className="font-bold text-[#8B0000] shrink-0">🚌 બસ દ્વારા (By Bus):</span>
                  <span><strong>સેન્ટ્રલ બસ ડેપો સુરત</strong> પણ ૨.૫ કિલોમીટરના અંતરે છે. રામપુરા વિસ્તાર માટે નિયમિત બસો ઉપલબ્ધ છે.</span>
                </div>
                <div className="flex gap-2 pt-2 border-t border-[#F2E8CF]/40">
                  <span className="font-bold text-[#8B0000] shrink-0">✈️ હવાઈ માર્ગે (By Air):</span>
                  <span><strong>સુરત ઇન્ટરનેશનલ એરપોર્ટ</strong> મંદિરથી અંદાજે ૧૬ કિલોમીટરના અંતરે છે, જ્યાંથી કેબ અથવા ભાડે વાહન મળી શકે છે.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Column 2: Inquiry in Gujarati */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#F2E8CF] premium-shadow h-full flex flex-col justify-between">
              
              <div>
                <h3 className="text-xl font-bold text-[#8B0000] flex items-center gap-2 mb-2">
                  <MessageSquare className="w-5.5 h-5.5 text-[#C1331D]" />
                  સેવા અને દર્શન પૂછપરછ કાર્યાલય
                </h3>
                <p className="text-xs text-stone-500 mb-6">
                  મંદિરમાં આવાસ બુકિંગ, ભંડારો, દાન અથવા અન્ય ઉત્સવ અંગે કોઈ પણ પ્રશ્ન માટે અહીં આપનો સંદેશો મોકલો.
                </p>

                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  {/* Full name input */}
                  <div>
                    <label className="block text-xs font-bold text-[#2D2D2D] mb-1.5">આપનું પૂરું નામ *</label>
                    <input
                      id="inquiry-input-name"
                      type="text"
                      name="fullName"
                      required
                      placeholder="દા.ત. ગોપાલભાઈ શાહ"
                      value={inquiryForm.fullName}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-[#F2E8CF] bg-[#FCF9F0] p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 text-[#2D2D2D]"
                    />
                  </div>

                  {/* Phone and Email Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#2D2D2D] mb-1.5">મોબાઇલ નંબર *</label>
                      <input
                        id="inquiry-input-phone"
                        type="tel"
                        name="phone"
                        required
                        pattern="[0-9]{10}"
                        maxLength={10}
                        placeholder="દા.ત. 98251 XXXXX"
                        value={inquiryForm.phone}
                        onChange={handleInputChange}
                        className="w-full rounded-xl border border-[#F2E8CF] bg-[#FCF9F0] p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 font-mono text-[#2D2D2D]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#2D2D2D] mb-1.5">ઇમેઇલ આઈડી (વૈકલ્પિક)</label>
                      <input
                        id="inquiry-input-email"
                        type="email"
                        name="email"
                        placeholder="તમારો ઇમેઇલ જણાવો"
                        value={inquiryForm.email}
                        onChange={handleInputChange}
                        className="w-full rounded-xl border border-[#F2E8CF] bg-[#FCF9F0] p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 text-[#2D2D2D]"
                      />
                    </div>
                  </div>

                  {/* Message Type */}
                  <div>
                    <label className="block text-xs font-bold text-[#2D2D2D] mb-1.5">પૂછપરછ નો પ્રકાર (Inquiry Type)</label>
                    <select
                      id="inquiry-input-type"
                      name="messageType"
                      value={inquiryForm.messageType}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-[#F2E8CF] bg-[#FCF9F0] p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 cursor-pointer text-[#2D2D2D]"
                    >
                      <option value="booking">શયન આવાસ અને રુમ બુકિંગ વિગત</option>
                      <option value="darshan">સેવા-દર્શન અને ઉત્સવ શણગાર વિગત</option>
                      <option value="donation">દાન પત્ર અને ધર્મ ભંડોળ સેવા યોગદાન</option>
                      <option value="other">મહા પ્રસાદ લંગર અને રવિવાર સભા વિગત</option>
                    </select>
                  </div>

                  {/* Message body */}
                  <div>
                    <label className="block text-xs font-bold text-[#2D2D2D] mb-1.5">વિગતવાર આપનો વિનમ્ર સંદેશો</label>
                    <textarea
                      id="inquiry-input-message"
                      name="message"
                      rows={3}
                      placeholder="આપનો પ્રશ્ન અહી લખો જેથી મંદિર કમિટી આપનો સંપર્ક કરી શકે..."
                      value={inquiryForm.message}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-[#F2E8CF] bg-[#FCF9F0] p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 text-[#2D2D2D]"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="btn-inquiry-submit"
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl bg-[#8B0000] hover:bg-[#C1331D] text-white font-bold text-xs uppercase tracking-wider text-center border-0 transition-all cursor-pointer shadow-md active:scale-97 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-[#FEF3C7]" />
                    સંદેશ મોકલો (Submit Query)
                  </button>
                </form>
              </div>

              {/* Inquiry Status indicator popup */}
              {showInquiryReceipt && (
                <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 animate-fadeIn transition-all flex items-start gap-2.5">
                  <ClipboardCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-sm">ધન્યવાદ! પવિત્ર પૂછપરછ પત્ર સફળતાપૂર્વક સબમિટ થયો છે.</h5>
                    <p className="text-xs text-stone-600 mt-1">મંદિર પ્રબંધક સમિતિ ટૂંક સમયમાં આપના મોબાઈલ નંબર પર સંપર્ક કરી જરૂરી વિગતો પૂરી પાડશે. જય સ્વામિનારાયણ!</p>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
