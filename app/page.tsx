import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import SecurityArchitecture from "../components/SecurityArchitecture";
import ServerNetwork from "../components/ServerNetwork";
import PricingMatrix from "../components/PricingMatrix";
import Footer from "../components/Footer";
import LoadingScreen from "../components/LoadingScreen";
import GlobeScrollNavigator from "../components/GlobeScrollNavigator";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <LoadingScreen />
      <Navbar />
      <GlobeScrollNavigator />
      <main style={{ flex: 1 }}>
        <HeroSection />
        <SecurityArchitecture />
        <ServerNetwork />
        <PricingMatrix />
      </main>
      <Footer />
    </div>
  );
}
