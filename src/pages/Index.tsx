import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhatWeDo from "@/components/WhatWeDo";
import OurSolutions from "@/components/OurSolutions/OurSolutions";
import Mission from "@/components/Mission";
import OurCommitments from "@/components/OurCommitments/OurCommitments";
import OurValues from "@/components/OurValues/OurValues";
import Statistics from "@/components/Statistics";
import OurProducts from "@/components/OurProducts";
import OurVision from "@/components/OurVision/OurVision";
import OurTeam from "@/components/OurTeam/OurTeam";
import SDGContributions from "@/components/SDGContributions/SDGContributions";
import OurPartners from "@/components/OurPartners/OurPartners";
import ContactUs from "@/components/ContactUs/ContactUs";
import Footer from "@/components/Footer/Footer";
import ScrollSection from "@/components/ScrollSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <Hero />
        <ScrollSection animation="fade-left" delay={200}>
          <div id="solutions"><OurSolutions /></div>
        </ScrollSection>
        <ScrollSection animation="fade-right">
          <Mission />
        </ScrollSection>
        <ScrollSection animation="scale-in" delay={200}>
          <OurCommitments />
        </ScrollSection>
        <ScrollSection animation="fade-up">
          <OurValues />
        </ScrollSection>
        <ScrollSection animation="fade-left" delay={400}>
          <Statistics />
        </ScrollSection>
        <ScrollSection animation="fade-right">
          <div id="produits"><OurProducts /></div>
        </ScrollSection>
        <ScrollSection animation="scale-in" delay={200}>
          <OurVision />
        </ScrollSection>
        <ScrollSection animation="fade-up">
          <div id="equipe"><OurTeam /></div>
        </ScrollSection>
        <ScrollSection animation="fade-left" delay={400}>
          <SDGContributions />
        </ScrollSection>
        <ScrollSection animation="fade-right">
          <OurPartners />
        </ScrollSection>
        <ScrollSection animation="fade-up" delay={200}>
          <div id="contact"><ContactUs /></div>
        </ScrollSection>
      </main>
      <Footer />
    </div>
  );
};

export default Index;