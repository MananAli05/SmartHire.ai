/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Categories } from "./components/Categories";
import { FeaturedShops } from "./components/FeaturedShops";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { Features } from "./components/Features";
import { Testimonials } from "./components/Testimonials";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="bg-background text-charcoal font-body-md overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Categories />
        <FeaturedShops />
        <FeaturedProducts />
        <Features />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
