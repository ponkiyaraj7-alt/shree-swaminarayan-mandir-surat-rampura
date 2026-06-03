/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Bed, Calendar, Users, ShieldCheck, CheckCircle, Smartphone, Clock, X, FileText, Sparkles } from "lucide-react";
import { ROOM_TYPES } from "../data";
import { RoomType, Booking } from "../types";
import { playBellChime } from "../utils/audio";

export default function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [bookingForm, setBookingForm] = useState<Booking>({
    roomTypeId: "",
    roomName: "",
    fullName: "",
    phone: "",
    checkInDate: "",
    checkOutDate: "",
    guestsCount: 2
  });
  
  const [activeTab, setActiveTab2] = useState<"book" | "history">("book");
  const [bookingReceipt, setBookingReceipt] = useState<any | null>(null);
  const [bookingsList, setBookingsList] = useState<any[]>([]);

  // Load existing bookings on component mount
  useEffect(() => {
    const saved = localStorage.getItem("swaminarayan_surat_rooms");
    if (saved) {
      try {
        setBookingsList(JSON.parse(saved));
      } catch (e) {
        console.warn("Could not read local bookings");
      }
    }
  }, []);

  const openBookingModal = (room: RoomType) => {
    playBellChime();
    setSelectedRoom(room);
    setBookingForm({
      roomTypeId: room.id,
      roomName: room.name,
      fullName: "",
      phone: "",
      checkInDate: new Date().toISOString().split("T")[0],
      checkOutDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
      guestsCount: 2
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: name === "guestsCount" ? parseInt(value) : value
    }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.fullName || !bookingForm.phone || !bookingForm.checkInDate || !bookingForm.checkOutDate) {
      alert("કૃપા કરીને બધી જરૂરી વિગતો ભરો.");
      return;
    }

    playBellChime();

    // Generate random sacred booking ID
    const receiptNum = "SR-" + Math.floor(1000 + Math.random() * 9000);
    const newBooking = {
      ...bookingForm,
      id: Math.random().toString(36).substr(2, 9),
      receiptNum,
      dateSubmitted: new Date().toLocaleDateString("gu-IN"),
      status: "તૈયાર (નિયત રસીદ પત્ર)"
    };

    const updatedList = [newBooking, ...bookingsList];
    setBookingsList(updatedList);
    localStorage.setItem("swaminarayan_surat_rooms", JSON.stringify(updatedList));

    setBookingReceipt(newBooking);
    setSelectedRoom(null); // Close main form modal
  };

  const clearBookingHistory = () => {
    if (confirm("શું આપ ખરેખર આપનો જૂનો હિસ્ટ્રી બુકિંગ ઓર્ડર રેકોર્ડ ક્લિયર કરવા માંગો છો?")) {
      setBookingsList([]);
      localStorage.removeItem("swaminarayan_surat_rooms");
    }
  };

  return (
    <section id="rooms" className="py-20 bg-[#FFFDF5] border-t border-[#F2E8CF] font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] border border-[#F2E8CF] text-xs font-bold uppercase tracking-wider mb-3">
            <Bed className="w-3.5 h-3.5 text-[#C1331D]" />
            યાત્રિકો માટે આવાસ સવલત
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#8B0000] tracking-tight leading-snug">
            શાંત નિવાસ: હરિભક્ત ઉતારો & ધર્મશાળા
          </h2>
          <div className="h-1 w-20 bg-[#F59E0B] mx-auto mt-4 rounded-full" />
          <p className="text-stone-600 mt-3 text-sm sm:text-base">
            દૂર-દૂરથી આવતા યાત્રીઓ, વિદેશીઓ અને તીર્થયાત્રીઓ માટે મંદિરમાં પ્રશંસનીય સ્વચ્છ બે બેડ વાળા સગવડતાભર્યા રૂમો ઉપલબ્ધ છે.
          </p>
        </div>

        {/* Accommodation Tab Switches */}
        <div className="flex items-center justify-center gap-3 mb-10 text-sm font-bold">
          <button
            id="tab-book-rooms"
            onClick={() => setActiveTab2("book")}
            className={`px-4 py-2 rounded-xl border cursor-pointer transition-all ${
              activeTab === "book"
                ? "bg-[#C1331D] border-[#C1331D] text-white shadow-md font-serif"
                : "bg-white text-stone-600 border-[#F2E8CF] hover:text-[#C1331D] font-serif"
            }`}
          >
            માહિતી અને રૂમ બુકિંગ
          </button>
          
          <button
            id="tab-history-rooms"
            onClick={() => setActiveTab2("history")}
            className={`px-4 py-2 rounded-xl border relative cursor-pointer transition-all ${
              activeTab === "history"
                ? "bg-[#C1331D] border-[#C1331D] text-white shadow-md font-serif"
                : "bg-white text-stone-600 border-[#F2E8CF] hover:text-[#C1331D] font-serif"
            }`}
          >
            બુકિંગ ઇતિહાસ (નજીકના ઓર્ડર)
            {bookingsList.length > 0 && (
              <span className="absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full bg-[#C1331D] text-[10px] text-white flex items-center justify-center font-bold">
                {bookingsList.length}
              </span>
            )}
          </button>
        </div>

        {activeTab === "book" ? (
          <div>
            {/* Rooms list layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-12">
              {ROOM_TYPES.map((room) => (
                <div
                  key={room.id}
                  className="rounded-2xl overflow-hidden bg-white border border-[#F2E8CF] premium-shadow transition-all flex flex-col md:flex-row"
                >
                  {/* Room Frame Image */}
                  <div className="md:w-1/2 relative min-h-[220px] bg-stone-100">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover image-enhance"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 rounded bg-[#8B0000]/95 backdrop-blur-sm px-2.5 py-1 text-xs text-[#FEF3C7] font-bold border border-[#F59E0B]/35 uppercase tracking-widest font-mono">
                      {room.price} / દિવસ
                    </div>
                  </div>

                  {/* Room Details Content Card */}
                  <div className="p-6 md:w-1/2 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-[#8B0000] font-serif leading-tight">
                        {room.name}
                      </h3>
                      
                      <div className="flex items-center gap-1.5 mt-2 text-xs text-stone-500 font-bold mb-3">
                        <Users className="w-4 h-4 text-[#F59E0B]" />
                        <span>મર્યાદા: {room.capacity}</span>
                      </div>

                      <p className="text-xs text-stone-600 leading-relaxed">
                        {room.description}
                      </p>

                      {/* features bullets */}
                      <div className="mt-4 space-y-1.5">
                        {room.features.map((feat, index) => (
                          <div key={index} className="flex items-center gap-1.5 text-xs text-[#2D2D2D]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C1331D] shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      id={`btn-book-room-${room.id}`}
                      onClick={() => openBookingModal(room)}
                      className="w-full mt-6 py-2.5 px-4 rounded-xl bg-[#8B0000] text-[#FFFDF5] hover:bg-[#C1331D] font-bold text-xs uppercase tracking-wider text-center border border-[#F59E0B]/30 transition-all cursor-pointer shadow-sm active:scale-97"
                    >
                      ઓનલાઇન તપાસ / રૂમ બુક કરો
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Dharamshala policies / guidelines */}
            <div className="p-6 rounded-2xl bg-[#FEF3C7]/20 border border-[#F2E8CF] max-w-4xl mx-auto text-[#2D2D2D]">
              <h4 className="font-serif font-bold text-[#B45309] text-sm sm:text-base flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-[#C1331D]" />
                યાત્રી નિવાસ નિયમાવલી અને અગત્યની સૂચનાઓ
              </h4>
              <ul className="text-xs sm:text-sm space-y-2 text-stone-700 divide-y divide-[#F2E8CF]/40">
                <li className="pt-2">૧. ધર્મશાળા માત્ર ધાર્મિક પ્રવાસ, યાત્રા તથા સ્વામિનારાયણ ભક્તો માટે જ અનામત રાખવામાં આવે છે.</li>
                <li className="pt-2">૨. પ્રવેશ સમયે યાત્રિકો પાસે ઓળખપત્ર (આધાર કાર્ડ/ચૂંટણી કાર્ડ) હોવું ફરજિયાત છે.</li>
                <li className="pt-2">૩. ચેક-ઇન સમય: બપોરે ૧૨:૦૦ કલાકે અને ચેક-આઉટ સમય: સવારે ૧૧:૦૦ કલાકનો રહેશે.</li>
                <li className="pt-2">૪. વ્યસન મુક્ત વાતાવરણ: ધર્મશાળા કંપાઉન્ડમાં કોઈપણ પ્રકારનું ધૂમ્રપાન, દારૂ, પાન-મસાલા, માંસાહારી ખોરાક સંપૂર્ણપણે પ્રતિબંધિત છે.</li>
              </ul>
            </div>
          </div>
        ) : (
          /* History tab */
          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 sm:p-8 border border-[#F2E8CF] shadow-sm">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-stone-100 mb-6 font-serif">
              <h3 className="text-lg font-bold text-[#8B0000]">આપના તાજેતરના બુકિંગ રેકોર્ડ્સ</h3>
              {bookingsList.length > 0 && (
                <button
                  id="btn-clear-booking-history"
                  onClick={clearBookingHistory}
                  className="text-xs text-[#C1331D] hover:text-[#8B0000] font-bold cursor-pointer underline"
                >
                  હિસ્ટ્રી ડિલીટ કરો
                </button>
              )}
            </div>

            {bookingsList.length === 0 ? (
              <div className="text-center py-10 text-stone-500 font-serif">
                <p className="text-sm">કોઈ સક્રિય બુકિંગ વિગતો હાલ ઉપલબ્ધ નથી.</p>
                <p className="text-xs mt-1">બુકિંગ પ્રક્રિયા પૂરી કરવા માટે ઉપર રૂમ બુક કરો બટન પર ક્લિક કરો.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookingsList.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-[#F2E8CF] hover:border-[#F59E0B] bg-[#FFFDF5] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 font-serif">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#FEF3C7] text-[#B45309]">
                          {item.receiptNum}
                        </span>
                        <span className="text-sm font-bold text-[#8B0000]">{item.roomName}</span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-1.5 mt-3 text-xs text-stone-600">
                        <div>યાત્રિક: <strong>{item.fullName}</strong></div>
                        <div>મોબાઇલ: <strong>{item.phone}</strong></div>
                        <div>ચેક-ઇન: <strong>{item.checkInDate}</strong></div>
                        <div>ચેક-આઉટ: <strong>{item.checkOutDate}</strong></div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end md:self-auto">
                      <span className="px-2.5 py-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 rounded-full border border-emerald-100">
                        {item.status}
                      </span>
                      <button
                        id={`btn-view-receipt-${item.id}`}
                        onClick={() => { playBellChime(); setBookingReceipt(item); }}
                        className="p-1 px-2.5 rounded border border-[#F2E8CF] text-xs text-stone-700 font-bold bg-white hover:bg-[#FFFDF5] transition-colors cursor-pointer"
                      >
                        રસીદ જુઓ
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* BOOKING MODAL (MAIN FORM) FIELD */}
      {selectedRoom && (
        <div id="booking-modal-overlay" className="fixed inset-0 bg-stone-950/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#FFFDF5] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#F2E8CF] animate-slideUp">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-[#8B0000] to-[#C1331D] text-[#FFFDF5] p-5 flex items-center justify-between border-b border-[#F59E0B]/35">
              <div>
                <h3 className="text-base font-bold font-serif">યાત્રી નિવાસ આરક્ષણ ફોર્મ (Booking)</h3>
                <p className="text-[11px] text-[#FEF3C7] mt-0.5 font-serif">{selectedRoom.name}</p>
              </div>
              <button
                id="btn-close-booking-modal"
                onClick={() => setSelectedRoom(null)}
                className="p-1.5 rounded-full hover:bg-white/10 text-stone-200 hover:text-white cursor-pointer"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleBookingSubmit} className="p-6 space-y-4 font-serif">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-[#2D2D2D] mb-1.5">યાત્રિક નું પૂરું નામ (Full Name) *</label>
                <input
                  id="booking-input-name"
                  type="text"
                  name="fullName"
                  required
                  placeholder="દા.ત. નરેન્દ્રભાઈ પટેલ"
                  value={bookingForm.fullName}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[#F2E8CF] bg-white p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 text-[#2D2D2D]"
                />
              </div>

              {/* Phone number */}
              <div>
                <label className="block text-xs font-bold text-[#2D2D2D] mb-1.5">મોબાઇલ નંબર (Mobile Phone) *</label>
                <input
                  id="booking-input-phone"
                  type="tel"
                  name="phone"
                  required
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="દા.ત. 9876543210"
                  value={bookingForm.phone}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[#F2E8CF] bg-white p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 font-mono text-[#2D2D2D]"
                />
              </div>

              {/* Grid Date fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2D2D2D] mb-1.5">ચેક-ઇન તારીખ (Check-In) *</label>
                  <input
                    id="booking-input-checkin"
                    type="date"
                    name="checkInDate"
                    required
                    value={bookingForm.checkInDate}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-[#F2E8CF] bg-white p-2.5 text-xs text-[#2D2D2D] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2D2D2D] mb-1.5">ચેક-આઉટ તારીખ (Check-Out) *</label>
                  <input
                    id="booking-input-checkout"
                    type="date"
                    name="checkOutDate"
                    required
                    value={bookingForm.checkOutDate}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-[#F2E8CF] bg-white p-2.5 text-xs text-[#2D2D2D] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 font-mono"
                  />
                </div>
              </div>

              {/* Guests Count */}
              <div>
                <label className="block text-xs font-bold text-[#2D2D2D] mb-1.5">સભ્યોની સંખ્યા (Total Guests) *</label>
                <select
                  id="booking-input-guests"
                  name="guestsCount"
                  value={bookingForm.guestsCount}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[#F2E8CF] bg-white p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 cursor-pointer text-[#2D2D2D]"
                >
                  <option value={1}>૧ સભ્ય (1 Person)</option>
                  <option value={2}>૨ સભ્યો (2 People)</option>
                  <option value={3}>૩ સભ્યો (3 People)</option>
                  <option value={4}>૪ સભ્યો કે વધુ (4+ People)</option>
                </select>
              </div>

              <div className="text-[11px] text-[#B45309] bg-[#FEF3C7]/40 rounded-lg p-3 border border-[#F2E8CF]">
                ⚠️ નોંધ: રૂમના દૈનિક સફાઈ ભંડોળ ફાળો {selectedRoom.price} ચેક-ઇન સમયે મંદિર કાર્યાલય ખાતે ચૂકવવાનો રહેશે.
              </div>

              {/* Submit Button */}
              <button
                id="booking-form-submit"
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#C1331D] text-white font-bold text-xs uppercase tracking-wider text-center border-0 hover:bg-[#8B0000] transition-colors shadow-md cursor-pointer active:scale-97"
              >
                સમર્પણ કરો અને બુકિંગ રસીદ મેળવો
              </button>
            </form>

          </div>
        </div>
      )}

      {/* COMPLETED BOOKED RECEIPT POPUP */}
      {bookingReceipt && (
        <div id="receipt-modal-overlay" className="fixed inset-0 bg-stone-950/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border-4 border-[#C1331D] animate-bounceOnce text-stone-900 font-serif">
            
            {/* Swaminarayan Tilak print style header */}
            <div className="bg-gradient-to-r from-[#8B0000] to-[#C1331D] text-white p-5 text-center relative">
              <div className="absolute top-2 right-2 text-white/40"><FileText className="w-12 h-12" /></div>
              <Sparkles className="w-6 h-6 text-[#FEF3C7] mx-auto animate-pulse mb-1" />
              <h3 className="font-bold text-base">શ્રી સ્વામિનારાયણ મંદિર નગોરીવાડ</h3>
              <p className="text-xs text-[#FEF3C7] tracking-wider">રામપુરા, સુરત • યાત્રી સદન બુકિંગ રસીદ</p>
            </div>

            {/* Receipt container details */}
            <div className="p-6 space-y-4">
              <div className="bg-[#FEF3C7] p-3 rounded-lg border border-[#F2E8CF] text-center">
                <div className="text-[10px] text-[#B45309] font-bold uppercase tracking-wider font-mono">રસીદ નંબર (Registration Code)</div>
                <div className="text-2xl font-extrabold text-[#C1331D] font-mono tracking-wider mt-0.5">{bookingReceipt.receiptNum}</div>
                <div className="text-[10px] text-stone-600 mt-1">બુકિંગ સ્ટેટસ: {bookingReceipt.status}</div>
              </div>

              <div className="divide-y divide-stone-100 text-xs sm:text-sm space-y-2">
                <div className="flex justify-between py-1.5 pt-3">
                  <span className="text-stone-500">યાત્રિકનું નામ:</span>
                  <strong className="text-stone-900 font-bold">{bookingReceipt.fullName}</strong>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-stone-500">મોબા. નંબર:</span>
                  <strong className="text-stone-900 font-mono font-bold">{bookingReceipt.phone}</strong>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-stone-500">રૂમ વિગત:</span>
                  <strong className="text-stone-900 font-bold">{bookingReceipt.roomName}</strong>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-stone-500">આવવાની તારીખ:</span>
                  <strong className="text-stone-800 font-bold font-mono">{bookingReceipt.checkInDate}</strong>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-stone-500">જવાની તારીખ:</span>
                  <strong className="text-stone-800 font-bold font-mono">{bookingReceipt.checkOutDate}</strong>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-stone-500">સભ્યોની સંખ્યા:</span>
                  <strong className="text-stone-900 font-bold">{bookingReceipt.guestsCount}</strong>
                </div>
              </div>

              {/* Instructions on arrival */}
              <div className="p-3 bg-[#FCF9F0] border border-[#F2E8CF] rounded-lg text-xs leading-relaxed text-stone-600">
                <div className="font-bold text-[#B45309] mb-1 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  આგામી પગલું (How to claim)
                </div>
                કૃપા કરીને આ રસીદ નો સ્ક્રીનશોટ અથવા રસીદ નંબર {bookingReceipt.receiptNum} સાચવો અને જ્યારે આપ મંદિરે પધારો ત્યારે નગોરીવાડ ઓફિસ ખાતે રજૂ કરો જેથી આપને રૂમ ફાળવવામાં આવે.
              </div>

              <button
                id="btn-close-receipt-modal"
                onClick={() => { playBellChime(); setBookingReceipt(null); }}
                className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-wider text-center transition-colors cursor-pointer border-0"
              >
                રસીદ બંધ કરો (Close)
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Custom localized modal styles */}
      <style>{`
        @keyframes slideUp {
          0% { transform: translateY(30px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-slideUp {
          animation: slideUp 0.35s ease-out forwards;
        }
        @keyframes bounceOnce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounceOnce {
          animation: bounceOnce 0.5s ease-out;
        }
      `}</style>

    </section>
  );
}
