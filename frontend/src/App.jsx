import { useState } from 'react';
import './styles/global.css';

import Header       from './components/Header';
import Hero         from './components/Hero';
import Services     from './components/Services';
import WhyUs        from './components/WhyUs';
import Inspection   from './components/Inspection';
import CtaBanner    from './components/CtaBanner';
import Footer       from './components/Footer';
import BookingModal from './components/BookingModal';
import Chatbot      from './components/Chatbot';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal  = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <>
      <Header     onBookNow={openModal} />
      <Hero       onBookNow={openModal} />
      <Services   onBookNow={openModal} />
      <WhyUs      onBookNow={openModal} />
      <Inspection onBookNow={openModal} />
      <CtaBanner  onBookNow={openModal} />
      <Footer />

      <BookingModal isOpen={modalOpen} onClose={closeModal} />
      <Chatbot />
    </>
  );
}
