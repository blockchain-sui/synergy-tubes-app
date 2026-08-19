/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Catalog from './components/Catalog';
import ProcessAndCase from './components/ProcessAndCase';
import PricingAndReviews from './components/PricingAndReviews';
import FAQAndFooter from './components/FAQAndFooter';

export default function App() {
  return (
    <div className="font-sans antialiased text-slate-900 bg-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <Catalog />
        <ProcessAndCase />
        <PricingAndReviews />
        <FAQAndFooter />
      </main>
    </div>
  );
}
