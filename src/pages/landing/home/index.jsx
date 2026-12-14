import CtaBanner from '@/components/common/CtaBanner'
import FaqSection from '@/components/common/FaqSection'
import useDocumentTitle from '@/hooks/useDocumentTitle'

import AcceptedSection from './components/AcceptedSection'
import ActivitySection from './components/ActivitySection'
import AppSection from './components/AppSection'
import BenefitSection from './components/BenefitSection'
import BranchSection from './components/BranchSection'
import HeroSection from './components/HeroSection'
import LeadFormSection from './components/LeadFormSection'
import ProgramSection from './components/ProgramSection'
import SchoolsSection from './components/SchoolsSection'
import StorySection from './components/StorySection'

// Urutan section sama persis dengan beranda rumbasha.vercel.app
export default function HomePage() {
  useDocumentTitle('home')

  return (
    <>
      <HeroSection />
      <LeadFormSection />
      <SchoolsSection />
      <ProgramSection />
      <BenefitSection />
      <AcceptedSection />
      <StorySection />
      <ActivitySection />
      <AppSection />
      <BranchSection />
      <CtaBanner />
      <FaqSection />
    </>
  )
}
