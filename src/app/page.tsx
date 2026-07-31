import Hero from '@/sections/Hero';
import BrandStory from '@/sections/BrandStory';
import FeaturedMenu from '@/sections/FeaturedMenu';
import SignatureDish from '@/sections/SignatureDish';
import StoreLocator from '@/sections/StoreLocator';
import OrderingSection from '@/sections/OrderingSection';
import PromotionSlider from '@/sections/PromotionSlider';
import FranchiseCTA from '@/sections/FranchiseCTA';
import NewsSection from '@/sections/NewsSection';
import Gallery from '@/sections/Gallery';
import RecruitmentCTA from '@/sections/RecruitmentCTA';
import FranchiseForm from '@/sections/FranchiseForm';
import ContactSection from '@/sections/ContactSection';

export default function Home() {
  return (
    <>
      <Hero />
      <BrandStory />
      <FeaturedMenu />
      <SignatureDish />
      <StoreLocator />
      <OrderingSection />
      <PromotionSlider />
      <FranchiseCTA />
      <NewsSection />
      <Gallery />
      <RecruitmentCTA />
      <FranchiseForm />
      <ContactSection />
    </>
  );
}
