"use client";

import React from "react";
import Navbar from "./Navbar";
import BehanceShowcase from "./BehanceShowcase";
import PortfolioSections from "./PortfolioSections";
import Footer from "./Footer";

export default function PortfolioApp() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <BehanceShowcase />
        <PortfolioSections />
      </main>
      <Footer />
    </div>
  );
}
