import Navigation from './components/Navigation';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import YouTubeVideos from './components/YouTubeVideos';
import ReelsAndShorts from './components/ReelsAndShorts';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a1f] text-white">
      <Navigation />
      <Hero />
      <TrustedBy />
      <YouTubeVideos />
      <ReelsAndShorts />
      <Testimonials />
      <Contact />
    </div>
  );
}

export default App;
