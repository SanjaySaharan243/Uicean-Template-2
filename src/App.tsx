import { useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { CompaniesStrip } from './components/CompaniesStrip';
import { FeaturesSection } from './components/FeaturesSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { ObjectionsSection } from './components/ObjectionsSection';
import { PricingSection } from './components/PricingSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);
  const [prefillEmail, setPrefillEmail] = useState('');

  const handleOpenAuth = (
    mode: 'login' | 'signup',
    plan?: string,
    email = ''
  ) => {
    setAuthMode(mode);
    setSelectedPlan(plan);
    setPrefillEmail(email);
    setAuthOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#151517] selection:bg-[#EEFF7A] selection:text-[#151517]">
      <Navbar onOpenAuth={handleOpenAuth} />

      <main>
        {/* 1. Hero Section (Above the fold) + Interactive Timeline Workspace */}
        <HeroSection onOpenAuth={handleOpenAuth} />

        {/* 2. Companies Strip */}
        <CompaniesStrip />

        {/* 3. Problem / Agitation Section */}
        <ProblemSection />

        {/* 4. Solution Section */}
        <SolutionSection />

        {/* 5. Testimonials / Reviews Section */}
        <TestimonialsSection />

        {/* 6. Features / Benefits Section */}
        <FeaturesSection />

        {/* 7. How It Works (3 Steps) */}
        <HowItWorksSection />

        {/* 8. Pricing Section */}
        <PricingSection
          onSelectPlan={(planName) => handleOpenAuth('signup', planName)}
        />

        {/* 9. Objection Handling & FAQ */}
        <ObjectionsSection />

        {/* 10. Final CTA & 11. Footer Summary */}
        <FinalCtaAndFooter onOpenAuth={handleOpenAuth} />
      </main>

      <AuthModal
        open={authOpen}
        mode={authMode}
        selectedPlan={selectedPlan}
        initialEmail={prefillEmail}
        onClose={() => setAuthOpen(false)}
        onSwitchMode={(nextMode) => setAuthMode(nextMode)}
      />
    </div>
  );
}
