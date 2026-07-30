import Head from "next/head";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import OverviewSection from "@/components/OverviewSection";
import EtiologySection from "@/components/EtiologySection";
import ClinicalSection from "@/components/ClinicalSection";
import DiagnosisSection from "@/components/DiagnosisSection";
import ManagementSection from "@/components/ManagementSection";
import EndovascularSection from "@/components/EndovascularSection";
import CaseInsightSection from "@/components/CaseInsightSection";
import RomsSection from "@/components/RomsSection";
import ComparisonSection from "@/components/ComparisonSection";
import OutcomesSection from "@/components/OutcomesSection";
import IIRSection from "@/components/IIRSection";
import AnatomySection from "@/components/AnatomySection";
import ReferencesSection from "@/components/ReferencesSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeSection, setActiveSection] = useState("overview");

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "etiology", label: "Etiology" },
    { id: "clinical", label: "Clinical" },
    { id: "diagnosis", label: "Diagnosis" },
    { id: "management", label: "Management" },
    { id: "endovascular", label: "Endovascular" },
    { id: "case-insight", label: "Endovascular-First" },
    { id: "roms", label: "ROMS Hybrid" },
    { id: "comparison", label: "Comparison" },
    { id: "outcomes", label: "Outcomes" },
    { id: "iir", label: "IIR Injury" },
    { id: "anatomy", label: "Anatomy" },
    { id: "references", label: "References" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const offsets = sections.map((s) => {
        const el = document.getElementById(s.id);
        if (!el) return { id: s.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: s.id, top: rect.top };
      });
      const current = offsets
        .filter((o) => o.top <= 120)
        .sort((a, b) => b.top - a.top)[0];
      if (current) setActiveSection(current.id);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Head>
        <title>Acute Mesenteric Ischemia — Clinical Reference</title>
        <meta name="description" content="Comprehensive clinical reference on Acute Mesenteric Ischemia (AMI) based on WSES 2022 Guidelines, ESTES 2016 Guidelines, and 2025 Gastroenterology Report review." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header sections={sections} activeSection={activeSection} />
      <main className="min-h-screen pt-16">
        <Hero />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <OverviewSection />
          <EtiologySection />
          <ClinicalSection />
          <DiagnosisSection />
          <ManagementSection />
          <EndovascularSection />
          <CaseInsightSection />
          <RomsSection />
          <ComparisonSection />
          <OutcomesSection />
          <IIRSection />
          <AnatomySection />
          <ReferencesSection />
        </div>
      </main>
      <Footer />
    </>
  );
}