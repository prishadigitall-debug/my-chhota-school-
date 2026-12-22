import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgramsSection } from './components/ProgramsSection';
import { CampusGallerySection } from './components/CampusGallerySection';
import { WhyUsSection } from './components/WhyUsSection';
import { PrincipalSection } from './components/PrincipalSection';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import type { ProgramName } from './siteConfig';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState<ProgramName>('Playgroup');

  const handleSelectProgramFromCard = (program: ProgramName) => {
    setSelectedProgram(program);
    const enquiryElement = document.getElementById('enquiry');
    if (enquiryElement) {
      enquiryElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-royal-blue focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroSection />
        <ProgramsSection onSelectProgram={handleSelectProgramFromCard} />
        <CampusGallerySection />
        <WhyUsSection />
        <PrincipalSection />
        <EnquirySection
          selectedProgram={selectedProgram}
          onProgramChange={setSelectedProgram}
        />
      </main>

      <Footer />
    </div>
  );
}
