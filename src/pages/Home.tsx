import Hero from '../components/Hero';
import Ticker from '../components/Ticker';
import Story from '../components/Story';
import WhyChooseUs from '../components/WhyChooseUs';
import StoryAbout from '../components/StoryAbout';
import BestSellers from '../components/BestSellers';
import MenuBanner from '../components/MenuBanner';
import Gallery from '../components/Gallery';
import Reviews from '../components/Reviews';
import ReservationSection from '../components/ReservationSection';
import Contact from '../components/Contact';
import SocialSection from '../components/SocialSection';

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Story />
      <WhyChooseUs />
      <StoryAbout />
      <BestSellers />
      <MenuBanner />
      <Gallery />
      <Reviews />
      <ReservationSection />
      <Contact />
      <SocialSection />
    </>
  );
}
