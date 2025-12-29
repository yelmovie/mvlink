'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Profile from '@/components/Profile';
import LinkButtons from '@/components/LinkButtons';
import ContactModal from '@/components/ContactModal';
import Footer from '@/components/Footer';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Profile />
        <LinkButtons onMailClick={() => setIsModalOpen(true)} />
      </main>
      <Footer />
      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
