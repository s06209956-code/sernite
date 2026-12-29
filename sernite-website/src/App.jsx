import { useEffect, useState } from 'react';
import Navbar from './components/navbar';
import Hero from './components/hero';
import About from './components/about';
import Services from './components/service';
import WhyChoose from './components/whychoose';
import Expertise from './components/expertise';
import Projects from './components/projects';
import Blog from './components/blog';
import Contact from './components/contact';
import Footer from './components/footer';
import AdminInquiries from './components/adminInquiries';
import UserDashboard from './pages/UserDashboard';
import './components/adminInquiries.css';

function getActiveView() {
  if (typeof window === 'undefined') return 'home';
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash.toLowerCase();

  if (hash === '#admin' || params.get('admin') === '1') {
    return 'admin';
  }
  if (hash === '#dashboard' || params.get('dashboard') === '1') {
    return 'dashboard';
  }
  return 'home';
}

function App() {
  const [view, setView] = useState(getActiveView);

  useEffect(() => {
    const syncView = () => {
      setView(getActiveView());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', syncView);
    window.addEventListener('popstate', syncView);
    return () => {
      window.removeEventListener('hashchange', syncView);
      window.removeEventListener('popstate', syncView);
    };
  }, []);

  if (view === 'admin') {
    return (
      <>
        <Navbar />
        <main>
          <AdminInquiries />
        </main>
        <Footer />
      </>
    );
  }

  if (view === 'dashboard') {
    return (
      <>
        <Navbar />
        <main>
          <UserDashboard />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <Expertise />
        <Projects />
        <Blog />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;