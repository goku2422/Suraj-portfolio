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
import ProofInNumbers from './components/ProofInNumbers';
import ClientReceipts from './components/ClientReceipts';
import SprintProcess from './components/SprintProcess';
import RetainerPackages from './components/RetainerPackages';
import AuditPostcard from './components/AuditPostcard';
import EditorialFooter from './components/EditorialFooter';
import { CaseStudyModal, ContactModal, ReelModal } from './components/Modals';
import { editorialData } from './data/portfolioData';

export default function App() {
  const [introKey, setIntroKey] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [reelPlaylist, setReelPlaylist] = useState([]);
  const [activeReelIdx, setActiveReelIdx] = useState(-1);
  const [contactOpen, setContactOpen] = useState(false);

  const handleOpenReel = (reel, list) => {
    const items = list && list.length ? list : [reel];
    const idx = items.findIndex((r) => r.videoUrl === reel.videoUrl && r.title === reel.title);
    setReelPlaylist(items);
    setActiveReelIdx(idx >= 0 ? idx : 0);
  };

  const activeReel = activeReelIdx >= 0 ? reelPlaylist[activeReelIdx] : null;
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
          onOpenReel={handleOpenReel}
          onOpenContact={() => setContactOpen(true)}
        />
        <UnfairAdvantageBanner onOpenContact={() => setContactOpen(true)} />
        <ProofInNumbers />
        <ClientReceipts onSelectProjectById={handleSelectProjectById} />
        <SprintProcess />
        <RetainerPackages />
        <AuditPostcard />
      </main>

      <EditorialFooter onSelectProjectById={handleSelectProjectById} />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPutToWork={() => setContactOpen(true)}
      />

      <ReelModal
        reel={activeReel}
        onClose={() => setActiveReelIdx(-1)}
        onPrev={
          reelPlaylist.length > 1
            ? () => setActiveReelIdx((i) => (i === 0 ? reelPlaylist.length - 1 : i - 1))
            : undefined
        }
        onNext={
          reelPlaylist.length > 1
            ? () => setActiveReelIdx((i) => (i === reelPlaylist.length - 1 ? 0 : i + 1))
            : undefined
        }
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
