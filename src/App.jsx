import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroMontage from './components/IntroMontage';
import RedDotCursor from './components/RedDotCursor';
import SpiderBurstCanvas from './components/SpiderBurstCanvas';
import NavAndEnvelope from './components/NavAndEnvelope';
import HeroEditable from './components/HeroEditable';
import QuoteAndCapabilities from './components/QuoteAndCapabilities';
import WorkCollage from './components/WorkCollage';
import BeforeYouAsk from './components/BeforeYouAsk';
import ReelShowcase from './components/ReelShowcase';
import UnfairAdvantageBanner from './components/UnfairAdvantageBanner';
import EditorialFooter from './components/EditorialFooter';
import { CaseStudyModal, ContactModal } from './components/Modals';
import { editorialData } from './data/portfolioData';

export default function App() {
  const [introKey, setIntroKey] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [burstEvent, setBurstEvent] = useState(null);

  const handleLogoBurst = (x, y) => {
    setBurstEvent({ id: Date.now() + Math.random(), x, y });
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  };

  const handleSelectProjectById = (id) => {
    const found = editorialData.workSection.cards.find((c) => c.id === id);
    if (found) setSelectedProject(found);
  };

  return (
    <div className="relative min-h-screen bg-[#F2EFE9] paper-grain text-[#141414]">
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroMontage key={introKey} onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      <RedDotCursor />
      <SpiderBurstCanvas burstEvent={burstEvent} />

      <NavAndEnvelope
        onOpenContact={() => setContactOpen(true)}
        onReplayIntro={handleReplayIntro}
        onLogoBurst={handleLogoBurst}
      />

      <main className="relative">
        <HeroEditable key={`hero-${introKey}-${!showIntro}`} ready={!showIntro} />
        <QuoteAndCapabilities onOpenContact={() => setContactOpen(true)} />
        <WorkCollage onSelectProject={(proj) => setSelectedProject(proj)} />
        <BeforeYouAsk />
        <ReelShowcase
          onSelectProjectById={handleSelectProjectById}
          onOpenContact={() => setContactOpen(true)}
        />
        <UnfairAdvantageBanner onOpenContact={() => setContactOpen(true)} />
      </main>

      <EditorialFooter onSelectProjectById={handleSelectProjectById} />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPutToWork={() => setContactOpen(true)}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
