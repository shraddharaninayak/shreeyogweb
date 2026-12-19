import { lazy, Suspense, useEffect } from 'react';
import Preloader from './components/Preloader.jsx';
import MotionRoot from './motion/useGsapMotion.js';
import BackToTop from './components/BackToTop.jsx';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Gallery = lazy(() => import('./pages/Gallery.jsx'));
const Projects = lazy(() => import('./pages/Projects.jsx'));
const ShreeKala = lazy(() => import('./pages/projects/ShreeKala.jsx'));
const ShreeAnant = lazy(() => import('./pages/projects/ShreeAnant.jsx'));
const ShreeBramhand = lazy(() => import('./pages/projects/ShreeBramhand.jsx'));
const ShreeMalhar = lazy(() => import('./pages/projects/ShreeMalhar.jsx'));
const ShreeNandan = lazy(() => import('./pages/projects/ShreeNandan.jsx'));
const ShreeNeelkanth = lazy(() => import('./pages/projects/ShreeNeelkanth.jsx'));
const ShreeNiwas = lazy(() => import('./pages/projects/ShreeNiwas.jsx'));
const ShreePandurang = lazy(() => import('./pages/projects/ShreePandurang.jsx'));
const ShreeSafalya = lazy(() => import('./pages/projects/ShreeSafalya.jsx'));
const SamruddhiPark = lazy(() => import('./pages/projects/SamruddhiPark.jsx'));
const ShreeChintamani = lazy(() => import('./pages/projects/ShreeChintamani.jsx'));
const ShreeNakshatra = lazy(() => import('./pages/projects/ShreeNakshatra.jsx'));
const ShreeNathEnclave = lazy(() => import('./pages/projects/ShreeNathEnclave.jsx'));
const ShreeNavashakti = lazy(() => import('./pages/projects/ShreeNavashakti.jsx'));
const ShreeNiketan = lazy(() => import('./pages/projects/ShreeNiketan.jsx'));
const ShreeNisarg = lazy(() => import('./pages/projects/ShreeNisarg.jsx'));
const ShreePadma = lazy(() => import('./pages/projects/ShreePadma.jsx'));
const ShreeSamarth = lazy(() => import('./pages/projects/ShreeSamarth.jsx'));
const ShreeShakuntal = lazy(() => import('./pages/projects/ShreeShakuntal.jsx'));
const ShreeVinayak = lazy(() => import('./pages/projects/ShreeVinayak.jsx'));
const ShreeVithalPark = lazy(() => import('./pages/projects/ShreeVithalPark.jsx'));
const ShreeVrundavan = lazy(() => import('./pages/projects/ShreeVrundavan.jsx'));
const ShreeVenkatesh = lazy(() => import('./pages/projects/ShreeVenkatesh.jsx'));
const ShreeVishwa = lazy(() => import('./pages/projects/ShreeVishwa.jsx'));

/** Plain-page behaviour for client-side navigation: honour #hash targets, otherwise start at the top. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return undefined; }
    let tries = 0;
    const id = setInterval(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el || ++tries > 20) {
        clearInterval(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
    return () => clearInterval(id);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <Preloader />
      <BackToTop />
      <ScrollManager />
      <MotionRoot />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/completed" element={<Projects />} />
          <Route path="/projects/ongoing" element={<Projects />} />
          <Route path="/projects/shree-kala" element={<ShreeKala />} />
          <Route path="/projects/shree-anant" element={<ShreeAnant />} />
          <Route path="/projects/shree-bramhand" element={<ShreeBramhand />} />
          <Route path="/projects/shree-malhar" element={<ShreeMalhar />} />
          <Route path="/projects/shree-nandan" element={<ShreeNandan />} />
          <Route path="/projects/shree-neelkanth" element={<ShreeNeelkanth />} />
          <Route path="/projects/shree-niwas" element={<ShreeNiwas />} />
          <Route path="/projects/shree-pandurang" element={<ShreePandurang />} />
          <Route path="/projects/shree-safalya" element={<ShreeSafalya />} />
          <Route path="/projects/samruddhi-park" element={<SamruddhiPark />} />
          <Route path="/projects/shree-chintamani" element={<ShreeChintamani />} />
          <Route path="/projects/shree-nakshatra" element={<ShreeNakshatra />} />
          <Route path="/projects/shree-nath-enclave" element={<ShreeNathEnclave />} />
          <Route path="/projects/shree-navashakti" element={<ShreeNavashakti />} />
          <Route path="/projects/shree-niketan" element={<ShreeNiketan />} />
          <Route path="/projects/shree-nisarg" element={<ShreeNisarg />} />
          <Route path="/projects/shree-padma" element={<ShreePadma />} />
          <Route path="/projects/shree-samarth" element={<ShreeSamarth />} />
          <Route path="/projects/shree-shakuntal" element={<ShreeShakuntal />} />
          <Route path="/projects/shree-vinayak" element={<ShreeVinayak />} />
          <Route path="/projects/shree-vithal-park" element={<ShreeVithalPark />} />
          <Route path="/projects/shree-vrundavan" element={<ShreeVrundavan />} />
          <Route path="/projects/shree-venkatesh" element={<ShreeVenkatesh />} />
          <Route path="/projects/shree-vishwa" element={<ShreeVishwa />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
