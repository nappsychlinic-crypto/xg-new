import HomeHero from "@/components/HomeHero";
import CompaniesCarousel from "@/components/CompaniesCarousel";
import RecentPosts from "@/components/RecentPosts";
import AccelerateTools from "@/components/AccelerateTools";
import CommunitiesSection from "@/components/CommunitiesSection";
import HomeFAQ from "@/components/HomeFAQ";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <HomeHero />
      <AccelerateTools />
      <CommunitiesSection />
      <RecentPosts />
      <HomeFAQ />
      <ContactSection />
      <CompaniesCarousel />
    </>
  );
}
