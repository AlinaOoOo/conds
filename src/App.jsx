import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Masters from './components/Masters';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import './index.css';

function App() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = () => {
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Services />
        <Masters />
        <ContactForm onFormSubmit={handleFormSubmit} formSubmitted={formSubmitted} />
      </main>
      <Footer />
    </div>
  );
}

export default App;