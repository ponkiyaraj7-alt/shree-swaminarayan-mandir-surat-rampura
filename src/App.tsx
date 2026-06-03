/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import DarshanAarti from "./components/DarshanAarti";
import Rooms from "./components/Rooms";
import Facilities from "./components/Facilities";
import ContactReach from "./components/ContactReach";
import Footer from "./components/Footer";
import { playBellChime } from "./utils/audio";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    // Scroll event observer to dynamically highlight the navbar item
    const sections = ["hero", "about", "darshan", "rooms", "facilities", "contact"];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      playBellChime(); // ring holy chime on interaction
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="bg-[#FFFDF5] min-h-screen text-[#2D2D2D] antialiased">
      {/* Decorative vertical border elements on deep-canvas layouts */}
      <div className="fixed top-0 bottom-0 left-0 w-1 sm:w-1.5 bg-gradient-to-b from-[#C1331D] via-[#F59E0B] to-[#8B0000] z-40" />
      <div className="fixed top-0 bottom-0 right-0 w-1 sm:w-1.5 bg-gradient-to-b from-[#C1331D] via-[#F59E0B] to-[#8B0000] z-40" />

      {/* Primary Navigation bar with drone controls */}
      <Navbar onNavClick={handleNavClick} activeSection={activeSection} />

      {/* Main Devotional Core */}
      <main className="overflow-x-hidden">
        
        {/* Hero Banner with live IST timezone timing */}
        <Hero onNavClick={handleNavClick} />

        {/* Temple History & Daily Shloka */}
        <About />

        {/* Interactive Virtual Puja Room, Bell ringing and Daily Darshans */}
        <DarshanAarti />

        {/* Accommodations, Tariffs, Guidelines, and Online Booking receipt printer */}
        <Rooms />

        {/* Food, water and modern security facilities */}
        <Facilities />

        {/* Route maps, directions guides and custom inquiries panel */}
        <ContactReach />

      </main>

      {/* Bottom traditional thematic footer footer */}
      <Footer onNavClick={handleNavClick} />
    </div>
  );
}

