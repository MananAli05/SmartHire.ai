import { Quote } from "lucide-react";
import { FadeIn } from "./FadeIn";

export function Testimonials() {
  return (
    <section className="py-xxxl overflow-hidden">
      <div className="max-w-max-width mx-auto px-margin-desktop">
        <FadeIn>
          <h2 className="font-headline-lg text-headline-lg text-on-surface text-center mb-xxxl">What our neighbors are saying</h2>
        </FadeIn>
        <div className="flex flex-wrap lg:flex-nowrap gap-xl">
          <FadeIn delay={0.1} className="flex-1 min-w-[320px]">
            <div className="h-full bg-white p-xxl rounded-nearmart border border-outline-variant relative flex flex-col justify-between">
              <Quote className="absolute top-lg right-lg text-surface-container-highest opacity-30" size={64} />
              <p className="text-body-md text-charcoal italic mb-xl relative z-10 leading-relaxed">
                "NearMart has completely changed how I shop. I used to go to big supermarkets, but now I get fresher food and unique gifts while supporting the baker down the street. The quality is unmatched."
              </p>
              <div className="flex items-center gap-md">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container">
                  <img className="w-full h-full object-cover" alt="Sarah Jenkins" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu4uZdYI5_F8rXbE8xZJTFUe8Pc1uZkZflcOxvV2CmBkE1e3s5SWxVmvK5Qw84TNVsd1lM1cOep2PL0rL9D-PuG1JVvCUCZPcHPXBSs7E8Vx5f3rw4GJ6P4nExnkFN7R6MLeQC4fTgXo_T6WKIbZPdvFUedJ2xmGKAlyELV-YBW7e7AKLtVSJYhlZq8y8nhPwwAXFL3tMKc_NcvHdYzctOMrVg5uNypClbquBfH5Nds8kdPc2nb0TC1A" />
                </div>
                <div>
                  <p className="font-label-md text-on-surface">Sarah Jenkins</p>
                  <p className="text-label-sm text-secondary">Local Resident</p>
                </div>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2} className="flex-1 min-w-[320px]">
            <div className="h-full bg-primary-container p-xxl rounded-nearmart relative flex flex-col justify-between">
              <Quote className="absolute top-lg right-lg text-white/10" size={64} />
              <p className="text-body-md text-on-primary-container italic mb-xl relative z-10 leading-relaxed">
                "As a local baker, NearMart gave me a platform to reach customers I never could before. They handle the logistics while I focus on the dough. It's been a game changer for my small business."
              </p>
              <div className="flex items-center gap-md">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-on-primary-container/20">
                  <img className="w-full h-full object-cover" alt="Marcello Rossi" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGXvhdyzO-h0blPCWbln7uj0b_HfLC7r51IuRRZrL53kgor2N-boFg4YDCuTQXZtFx1Arrz2mpf055M4Ecv-_N8yH7wh4piipV4pByJ8sZgQ-uuayUtmzgw0mB43KKgxWYmv2D-AGEWHrA2FFvJRvD6ML60BczpLiNFaQF0XvuM38MtGXI0m1eGt2kNi1UUTG-kFhXe57Ie34T0hXKFIeGmhBGKCC_jdo_o3ArFVwXAXuMieRtWXs1tA" />
                </div>
                <div>
                  <p className="font-label-md text-on-primary-container">Marcello Rossi</p>
                  <p className="text-label-sm text-on-primary-container/80">Owner, The Daily Sourdough</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
