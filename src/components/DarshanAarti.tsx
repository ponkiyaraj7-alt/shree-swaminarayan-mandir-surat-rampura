/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Flame, Bell, Sparkles, Share2, Eye, Compass, Heart, Check } from "lucide-react";
import { playBellChime } from "../utils/audio";
import { GALLERY_IMAGES } from "../data";

export default function DarshanAarti() {
  const [isDiyaLit, setIsDiyaLit] = useState(false);
  const [bellRingsCount, setBellRingsCount] = useState(0);
  const [isBellSwinging, setIsBellSwinging] = useState(false);
  const [activeGalleryTab, setActiveGalleryTab] = useState<"all" | "exterior" | "rituals">("all");
  const [offeredPrasad, setOfferedPrasad] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [likedImages, setLikedImages] = useState<Record<string, boolean>>({});

  const handleBellRing = () => {
    setIsBellSwinging(true);
    setBellRingsCount(prev => prev + 1);
    playBellChime();
    
    setTimeout(() => {
      setIsBellSwinging(false);
    }, 1200);
  };

  const toggleDiya = () => {
    playBellChime();
    setIsDiyaLit(!isDiyaLit);
  };

  const prasadItems = [
    { name: "કેસર પેંડા (Kesar Peda)", desc: "પ્રભુનો પ્રિય પવિત્ર પ્રસાદ", key: "peda" },
    { name: "શુદ્ધ ઘીના મોહનથાળ", desc: "શાસ્ત્રોક્ત મધુર સ્વાદ", key: "mohanthal" },
    { name: "તાજા ફળોની થાળી", desc: "તાજા સફરજન, અનાર અને કેળા", key: "fruits" },
    { name: "પંચામૃત કટોરી", desc: "દહીં, મધ, ઘી અને ગંગાજળ", key: "panchamrit" }
  ];

  const handleOfferPrasad = (key: string) => {
    playBellChime();
    setOfferedPrasad(key);
    setTimeout(() => {
      setOfferedPrasad(null);
    }, 6000);
  };

  const handleLikeImage = (id: string) => {
    setLikedImages(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShareWhatsApp = (title: string) => {
    const text = `જય સ્વામિનારાયણ! રામપુરા, સુરત સ્વામિનારાયણ મંદિરથી આ જુઓ: ${title} - દિવ્ય દર્શન મેળવવા માટે લીંક ખોલો: ${window.location.href}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
  };

  const filteredGallery = GALLERY_IMAGES.filter(img => {
    if (activeGalleryTab === "all") return true;
    return img.category === activeGalleryTab;
  });

  return (
    <section id="darshan" className="py-20 bg-[#FFFDF5] text-[#2D2D2D] relative overflow-hidden border-t border-[#F2E8CF]">
      {/* Decorative Traditional Border top/bottom lines */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C1331D] via-[#F59E0B] to-[#8B0000]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] border border-[#F2E8CF] text-xs font-bold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5 text-[#C1331D]" />
            VIRTUAL PUJA ROOM • દિવ્ય અનુભૂતિ
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#8B0000] tracking-tight leading-snug">
            આધ્યાત્મિક સેવા અને વર્ચ્યુઅલ દર્શન ખંડ
          </h2>
          <div className="h-1 w-20 bg-[#F59E0B] mx-auto mt-4 rounded-full" />
          <p className="text-stone-600 font-serif mt-3 text-sm sm:text-base">
            જો આપ રૂબરૂ આવી ન શકો, તો ચિંતા કરશો નહીં. સ્વામિનારાયણ પ્રભુના શાંત મનથી પવિત્ર દર્શન કરો, વર્ચ્યુઅલ કલાકૃતિઓથી આરતી સેવા કરો.
          </p>
        </div>

        {/* virtual interactive puja screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-20">
          
          {/* Section 1: The Virtual puja Altar */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#F2E8CF] shadow-[0_15px_30px_rgba(139,0,0,0.05)] relative flex flex-col items-center justify-center min-h-[460px] overflow-hidden text-center group">
              
              {/* Devotional background aura when lit */}
              <div className={`absolute w-[400px] h-[400px] rounded-full blur-[120px] transition-all duration-1000 -z-10 ${
                isDiyaLit ? "bg-[#F59E0B]/15 scale-110" : "bg-transparent"
              }`} />

              {/* HANGING BRASS BELL */}
              <div className="absolute top-0 flex flex-col items-center z-20">
                <div className="w-1.5 h-16 bg-gradient-to-b from-stone-400 to-[#F59E0B] shadow-sm" />
                <button
                  id="interact-temple-bell"
                  onClick={handleBellRing}
                  className={`relative transform origin-top focus:outline-none cursor-pointer filter hover:brightness-110 ${
                    isBellSwinging ? "animate-bell-swing" : ""
                  }`}
                  title="મંદિરની આ ઘંટડી વગાડો (ક્લિક કરો)"
                >
                  <Bell className="w-14 h-14 text-[#F59E0B] drop-shadow-[0_4px_10px_rgba(245,158,11,0.3)]" />
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#FEF3C7] rounded-full animate-pulse" />
                </button>
              </div>

              {/* Main Deities Murti Frame with soft glow layout */}
              <div className="relative max-w-xs mx-auto mt-20 mb-8 z-10">
                <div className={`absolute inset-0 rounded-2xl border-2 transition-all duration-700 ${
                  isDiyaLit ? "border-[#F59E0B] shadow-[0_0_30px_rgba(245,158,11,0.3)]" : "border-[#F2E8CF]"
                }`} />
                <img
                  src="https://cdn.yatradham.org/media/catalog/product/u/n/unnamed_2__2_1.jpg"
                  alt="Bhagwan Swaminarayan Altar"
                  className={`w-full h-64 object-cover rounded-2xl transition-all duration-1000 ${
                    isDiyaLit ? "brightness-110 contrast-105 saturate-110 scale-102" : "brightness-[0.5] grayscale-[10%]"
                  }`}
                  referrerPolicy="no-referrer"
                />
                
                {/* Traditional Sanskrit floating chant overlay when lit */}
                {isDiyaLit && (
                  <div className="absolute inset-x-0 bottom-4 text-center bg-[#8B0000]/95 backdrop-blur-sm py-1.5 px-3 mx-4 rounded-lg animate-fadeIn text-xs text-[#FEF3C7] font-bold tracking-wider shadow-md">
                    ૐ શ્રી ઘનશ્યામાય નમઃ
                  </div>
                )}
                
                {/* Visual sparkles when lit */}
                {isDiyaLit && (
                  <div className="absolute top-4 right-4 text-[#F59E0B] animate-pulse">
                    <Sparkles className="w-5 h-5" />
                  </div>
                )}
              </div>

              {/* INTERACTIVE COMPONENT: PLATE OF DIYA AND LIT TRIGGER BUTTONS */}
              <div className="relative z-20 flex flex-col sm:flex-row items-center gap-4 w-full justify-center font-serif">
                
                {/* Light Diya button */}
                <button
                  id="interact-diya-trigger"
                  onClick={toggleDiya}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold cursor-pointer transition-all duration-300 shadow-md ${
                    isDiyaLit
                      ? "bg-[#8B0000] hover:bg-[#C1331D] text-white border border-[#C1331D]"
                      : "bg-[#F59E0B] hover:bg-[#D97706] text-white border border-[#FEF3C7]"
                  }`}
                >
                  <Flame className={`w-5 h-5 ${isDiyaLit ? "text-[#FEF3C7] animate-bounce" : "text-white animate-pulse"}`} />
                  {isDiyaLit ? "દિવડો શાંત કરો (Off)" : "મંત્રોચ્ચાર સાથે દીવો પ્રગટાવો"}
                </button>

                {/* Ring Bell trigger */}
                <button
                  id="interact-bell-trigger"
                  onClick={handleBellRing}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FCF9F0] hover:bg-[#FEF3C7] border border-[#F2E8CF] font-bold transition-transform cursor-pointer active:scale-95 text-[#2D2D2D] text-sm"
                >
                  <Bell className="w-4 h-4 text-[#C1331D] group-hover:rotate-12" />
                  આરતી માટે ઘંટડી વગાડો ({bellRingsCount})
                </button>
              </div>

              {/* Feedback text status */}
              <div className="mt-4 font-serif text-stone-500 text-xs">
                {isDiyaLit ? (
                  <span className="text-[#B45309] font-bold flex items-center justify-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 animate-spin text-[#F59E0B]" />
                    દિવ્ય દિવડો પ્રજ્વલિત છે! આપની મનોકામના પૂર્ણ થાય.
                  </span>
                ) : (
                  "દિવડો પ્રગટાવવા બટન પર ક્લિક કરો."
                )}
              </div>

            </div>
          </div>

          {/* Section 2: Virtual Prasad Thaal service */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#F2E8CF] shadow-[0_15px_30px_rgba(139,0,0,0.05)] h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-serif font-bold text-[#8B0000] flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-[#F59E0B] animate-pulse" />
                  વર્ચ્યુઅલ થાળ ભોગ સેવા
                </h3>
                <p className="text-xs text-stone-500 font-serif mb-6">
                  ભગવાનને આપની શ્રદ્ધાથી નીચેનામાંથી કોઈ પણ નૈવેધ ધરો (વર્ચ્યુઅલ થાળ અર્પણ કરો).
                </p>

                {/* Prasad Grids */}
                <div className="space-y-3.5">
                  {prasadItems.map((item) => (
                    <button
                      id={`prasad-offer-${item.key}`}
                      key={item.key}
                      onClick={() => handleOfferPrasad(item.key)}
                      disabled={offeredPrasad !== null}
                      className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                        offeredPrasad === item.key
                          ? "bg-[#FEF3C7] border-[#F59E0B] text-[#8B0000] ring-2 ring-[#F59E0B]/40 font-serif"
                          : offeredPrasad !== null
                            ? "bg-[#FCF9F0] border-stone-200 text-stone-400 opacity-50 cursor-not-allowed"
                            : "bg-[#FCF9F0] border-[#F2E8CF] hover:border-[#F59E0B] hover:bg-[#FEF3C7]/20 text-[#2D2D2D] font-serif"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold flex items-center gap-1.5">
                          {offeredPrasad === item.key && (
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                          )}
                          {item.name}
                        </div>
                        <div className="text-[11px] text-stone-500 mt-0.5">{item.desc}</div>
                      </div>

                      <div className={`px-2.5 py-1 text-[11px] font-bold tracking-wider rounded border uppercase ${
                        offeredPrasad === item.key 
                          ? "bg-[#FEF3C7] text-[#8B0000] border-[#F59E0B]" 
                          : "bg-white text-[#B45309] border-[#F2E8CF]"
                      }`}>
                        {offeredPrasad === item.key ? "ધરાવેલ છે" : "થાળ અર્પણ"}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Prasad feedback status message */}
              <div className="min-h-16 flex items-center justify-center p-4 bg-[#FEF3C7]/30 rounded-xl border border-[#F2E8CF] mt-6 md:mt-4 text-center font-serif">
                {offeredPrasad ? (
                  <div className="animate-fadeIn">
                    <p className="text-sm font-bold text-[#8B0000]">
                      પ્રભુ શ્રી સ્વામિનારાયણે ભાવ સેવાનો ભોગ સાનંદ સ્વીકાર્યો છે! 🙏
                    </p>
                    <p className="text-[11px] text-stone-700 mt-1">
                      તમારા ઘરમાં શાંતિ, સુખ, સમૃદ્ધિ અને સદાચારની દિવ્ય વૃદ્ધિ થાઓ.
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-stone-500 italic">
                    ઉપરોકત થાળ પર ક્લિક કરીને પ્રભુને વર્ચ્યુઅલી મધુર નૈવેધ ધરાવી શકો છો.
                  </p>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Section 3: Today's Divine Gallery (આજના દિવ્ય શણગાર દર્શન) */}
        <div className="border-t border-[#F2E8CF] pt-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5 mb-10">
            <div>
              <h3 className="text-2xl font-serif font-bold text-[#8B0000] flex items-center gap-2">
                <Compass className="w-5.5 h-5.5 text-[#C1331D]" />
                આજના દિવ્ય શણગાર અને નૂતન અલ્બમ
              </h3>
              <p className="text-xs text-stone-500 font-serif mt-0.5">
                Surat Rampura Mandir actual aesthetic photography of deities & structures.
              </p>
            </div>

            {/* Traditional tab switch for gallery category */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#FCF9F0] border border-[#F2E8CF] text-xs font-bold font-serif">
              <button
                id="gallery-tab-all"
                onClick={() => setActiveGalleryTab("all")}
                className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                  activeGalleryTab === "all" ? "bg-[#C1331D] text-white" : "text-stone-600 hover:text-[#C1331D]"
                }`}
              >
                તમામ ફોટો
              </button>
              <button
                id="gallery-tab-rituals"
                onClick={() => setActiveGalleryTab("rituals")}
                className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                  activeGalleryTab === "rituals" ? "bg-[#C1331D] text-white" : "text-stone-600 hover:text-[#C1331D]"
                }`}
              >
                પૂજા અને અર્ચન ધર્મ
              </button>
              <button
                id="gallery-tab-exterior"
                onClick={() => setActiveGalleryTab("exterior")}
                className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                  activeGalleryTab === "exterior" ? "bg-[#C1331D] text-white" : "text-stone-600 hover:text-[#C1331D]"
                }`}
              >
                મંદિર બાહ્ય શોભા
              </button>
            </div>
          </div>

          {/* Photo gallery grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-serif">
            {filteredGallery.map((img) => {
              const isLiked = likedImages[img.id] || false;
              return (
                <div
                  key={img.id}
                  className="rounded-2xl overflow-hidden bg-white border border-[#F2E8CF] premium-shadow group hover:border-[#F59E0B] transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative overflow-hidden aspect-[4/3] bg-stone-100 cursor-zoom-in" onClick={() => setSelectedImage(img.url)}>
                    <img
                      src={img.url}
                      alt={img.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 image-enhance"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="flex items-center gap-1 text-xs text-[#FEF3C7] font-bold">
                        <Eye className="w-4 h-4 text-[#F59E0B]" /> મોટી સાઈઝ માં જુઓ
                      </span>
                    </div>

                    <div className="absolute top-3 left-3 bg-[#8B0000] px-2 py-0.5 rounded text-[10px] text-[#FEF3C7] font-bold uppercase tracking-wider">
                      {img.category === "exterior" ? "મંદિર બાહ્ય શોભા" : "દિવ્ય ધર્મ વિધિ"}
                    </div>
                  </div>

                  <div className="p-4 sm:p-5">
                    <h4 className="text-base font-bold text-[#8B0000]">{img.title}</h4>
                    <p className="text-xs text-stone-500 mt-1">{img.caption}</p>

                    <div className="flex items-center justify-between border-t border-[#F2E8CF] pt-4 mt-4">
                      {/* Like devotion */}
                      <button
                        id={`btn-like-gallery-${img.id}`}
                        onClick={() => handleLikeImage(img.id)}
                        className={`flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                          isLiked ? "text-[#C1331D]" : "text-stone-500 hover:text-[#C1331D]"
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? "fill-[#C1331D]" : ""}`} />
                        {isLiked ? "ભાવ સ્વીકાર" : "નમન વંદન"}
                      </button>

                      {/* Share WhatsApp */}
                      <button
                        id={`btn-share-whatsapp-${img.id}`}
                        onClick={() => handleShareWhatsApp(img.title)}
                        className="flex items-center gap-1.5 text-xs text-emerald-600 hover:text-emerald-700 font-bold transition-colors cursor-pointer"
                        title="વોટ્સએપ ગ્રુપમાં શેર કરો"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        ગ્રુપ શેર
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          id="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 cursor-zoom-out animate-fadeIn"
        >
          <div className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-xl border border-stone-800">
            <img
              src={selectedImage}
              alt="Darshan Enlarged"
              className="w-full h-auto object-contain max-h-[85vh]"
              referrerPolicy="no-referrer"
            />
            <button
              id="btn-lightbox-close"
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white rounded-full p-2 border border-white/20 focus:outline-none cursor-pointer"
            >
              Close [✕]
            </button>
          </div>
        </div>
      )}

      {/* CSS keyframe animations defined safely inside style tag */}
      <style>{`
        @keyframes bell-swing {
          0% { transform: rotate(0); }
          15% { transform: rotate(18deg); }
          30% { transform: rotate(-15deg); }
          45% { transform: rotate(10deg); }
          60% { transform: rotate(-8deg); }
          75% { transform: rotate(5deg); }
          90% { transform: rotate(-2deg); }
          100% { transform: rotate(0); }
        }
        .animate-bell-swing {
          transform-origin: top center;
          animation: bell-swing 1.2s ease-in-out;
        }
      `}</style>

    </section>
  );
}
