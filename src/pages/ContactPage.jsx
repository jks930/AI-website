import React, { useEffect } from 'react';
import PageBanner from '../components/layout/PageBanner';
import ContactForm from '../components/contact/ContactForm';

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="flex-grow">
      <ContactForm />
    </main>
  );
};

export default ContactPage;
