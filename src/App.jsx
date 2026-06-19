import React from "react";
import MainLayout from "./layouts/MainLayout";
import HeroSection from "./sections/HeroSection";
import CelebrityProofSection from "./sections/CelebrityProofSection";
import BenefitsSection from "./sections/BenefitsSection";
import ProofVideosSection from "./sections/ProofVideosSection";
import WhatYouWillLearnSection from "./sections/WhatYouWillLearnSection";
import ProductsShowcaseSection from "./sections/ProductsShowcaseSection";
import TrustSection from "./sections/TrustSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import SpecialOfferSection from "./sections/SpecialOfferSection";
import MoreProofSection from "./sections/MoreProofSection";
import LastProofSection from "./sections/LastProofSection";
import ImpactPhraseSection from "./sections/ImpactPhraseSection";
import ClosingSection from "./sections/ClosingSection";
import FormulaSecretSection from "./sections/FormulaSecretSection";
import FinalOfferSection from "./sections/FinalOfferSection";

function App() {
  return (
    <MainLayout>
      <HeroSection />
      <CelebrityProofSection />
      <BenefitsSection />
      <ProofVideosSection />
      <WhatYouWillLearnSection />
      <ProductsShowcaseSection />
      <TrustSection />
      <TestimonialsSection />
      <SpecialOfferSection />
      <MoreProofSection />
      <LastProofSection />
      <ImpactPhraseSection />
      <ClosingSection />
      <FormulaSecretSection />
      <FinalOfferSection />
    </MainLayout>
  );
}

export default App;