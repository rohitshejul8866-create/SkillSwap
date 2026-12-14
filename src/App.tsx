/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { StoreProvider } from './store';
import { Navbar } from './components/Navbar';
import { LandingHero } from './components/LandingHero';
import { MarketplaceView } from './components/MarketplaceView';
import { WalletView } from './components/WalletView';
import { MySessionsView } from './components/MySessionsView';
import { MentorDeskView } from './components/MentorDeskView';
import { Footer } from './components/Footer';
import { SkillCategory, SkillOffer } from './types';

export function AppContent() {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'wallet' | 'sessions' | 'mentor'>('marketplace');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<SkillCategory | 'All'>('All');
  const [selectedOfferToBook, setSelectedOfferToBook] = useState<SkillOffer | null>(null);

  return (
    <div className="min-h-screen bg-[#F8F4E8] text-[#09090B] flex flex-col font-sans selection:bg-[#D2E823] selection:text-[#09090B]">
      
      {/* Sticky Inset Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onBrowseClick={() => { setSelectedCategoryFilter('All'); setSelectedOfferToBook(null); }}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {activeTab === 'marketplace' && (
          <div className="space-y-12">
            <LandingHero 
              onSelectCategory={(cat) => setSelectedCategoryFilter(cat)}
              onExploreClick={() => {
                const el = document.getElementById('marketplace-grid');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onSelectOffer={(offer) => setSelectedOfferToBook(offer)}
            />
            
            <div id="marketplace-grid" className="scroll-mt-24">
              <MarketplaceView 
                initialCategoryFilter={selectedCategoryFilter} 
                selectedOfferToBook={selectedOfferToBook}
                onClearSelectedOffer={() => setSelectedOfferToBook(null)}
              />
            </div>
          </div>
        )}

        {activeTab === 'wallet' && <WalletView />}

        {activeTab === 'sessions' && <MySessionsView />}

        {activeTab === 'mentor' && <MentorDeskView />}

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
