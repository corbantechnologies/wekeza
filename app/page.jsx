"use client";
import ContactSales from "@/components/landing/ContactSales";
import Features from "@/components/landing/Features";
import Footer from "@/components/landing/Footer";
import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";
import React from "react";

function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <ContactSales />
      <Footer />
    </div>
  );
}

export default LandingPage;
