import { MapPin, ArrowUpRight } from "lucide-react";
import { FadeIn } from "./FadeIn";

export function Hero() {
  return (
    <section className="relative min-h-[870px] flex items-center pt-xxl hero-gradient">
      <div className="max-w-max-width mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-xxxl items-center">
        <div className="z-10">
          <FadeIn>
            <span className="inline-block px-md py-xs rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm mb-lg">
              CURATED HYPERLOCAL QUALITY
            </span>
            <h1 className="font-display text-display text-on-surface mb-md">
              Your neighborhood’s finest, <span className="text-primary">all in one place.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-secondary mb-xxl max-w-xl">
              Discover the soul of your community. NearMart connects you with elite local artisans, farmers, and bakers for a more sustainable, high-quality life.
            </p>
            <div className="flex flex-col sm:flex-row gap-base p-2 bg-surface-container-lowest border border-outline-variant rounded-nearmart shadow-lg max-w-xl">
              <div className="flex flex-1 items-center px-md border-b sm:border-b-0 sm:border-r border-outline-variant py-sm">
                <MapPin className="text-primary mr-sm" size={24} />
                <input className="border-none focus:outline-none focus:ring-0 w-full bg-transparent font-body-md text-charcoal" placeholder="Enter your neighborhood..." type="text" />
              </div>
              <button className="bg-primary text-on-primary px-xxl py-md rounded-nearmart font-label-md hover:opacity-90 transition-opacity">
                Find Local Gems
              </button>
            </div>
          </FadeIn>
        </div>
        <div className="relative hidden lg:block">
          <FadeIn delay={0.2}>
            <div className="relative rounded-nearmart overflow-hidden shadow-2xl aspect-[4/5]">
              <img className="w-full h-full object-cover" alt="A warm, brightly lit high-end local grocery store interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj7QRiFuu_AAtU4QwQ1qlQBZwnmIbgubHHxVlAQx-3FMX231DDWPnweOkSZd-7V7eZCu4_9ZwHZ2LDPQIHOH4e4RvaXpsu7JAZFApeMnyuYoG6oFwNHkZvlU2f6caUam13b7Zk-8E3PXPGExxIs4f5D0SESgb-Xi8rjChsAByQlm36X1VVyHdr8dU3lQwNoLKZ0DS0MfXWvwfsXFsdxpMCaE5uAWM7wfkump_6SW_ffQ0HZWCTROpDuw" />
              <div className="absolute bottom-md left-md right-md glass-effect p-lg rounded-nearmart border border-white/20">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-label-sm text-primary mb-1">FEATURED MERCHANT</p>
                    <p className="font-headline-sm text-charcoal">Green Willow Bakery</p>
                  </div>
                  <div className="bg-primary rounded-full p-2 text-white">
                    <ArrowUpRight size={24} />
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
