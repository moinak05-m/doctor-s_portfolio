import React from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Appointment } from './pages/Appointment';
import { Contact } from './pages/Contact';

const INITIAL_TESTIMONIALS = [
  {
    id: 1,
    name: "Aarav Sharma",
    rating: 5,
    date: "2 days ago",
    comment: "Excellent experience! Dr. Souptik Pal is very professional and the treatment was completely painless. Highly recommended for kids too."
  },
  {
    id: 2,
    name: "Priya Das",
    rating: 5,
    date: "1 week ago",
    comment: "The clinic environment is very premium and clean. I had a root canal done and the results are amazing. Thank you doctor!"
  },
  {
    id: 3,
    name: "Rahul Mehra",
    rating: 4,
    date: "2 weeks ago",
    comment: "Good service and friendly staff. The waiting time was a bit more than expected but the treatment quality made up for it."
  }
];

function App() {
  const [activePage, setActivePage] = React.useState('home');
  const [testimonials, setTestimonials] = React.useState(INITIAL_TESTIMONIALS);

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <Home onBooking={() => setActivePage('appointment')} onServices={() => setActivePage('services')} testimonials={testimonials} setTestimonials={setTestimonials} />;
      case 'about': return <About />;
      case 'services': return <Services />;
      case 'appointment': return <Appointment />;
      case 'contact': return <Contact />;
      default: return <Home onBooking={() => setActivePage('appointment')} onServices={() => setActivePage('services')} testimonials={testimonials} />;
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar activePage={activePage} onNavChange={setActivePage} />
      <main>
        {renderPage()}
      </main>
      <Footer onNavChange={setActivePage} />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
