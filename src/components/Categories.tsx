import { FadeIn } from "./FadeIn";

const categories = [
  {
    title: "Fresh Produce",
    subtitle: "Straight from the farm",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAlunr6YKEbCR2lwMLGTgQHsy7anCMYl-bE7h9nHocwhpiWcyTEgH5eGBqtPcNJaRJkUUY2BtllJKbTxhd_rq0q3AsGo7psGdt7o2PstZsm9fWq629xy_gP5kNtYXQjyTmg1QNeG9jE9R2SO64VSUbRas4_aLRq2pTerECtiW4L7zuoh2Vnznoy7vdq1UTsQvj-2hGe0Z9zJBClg5n9R_tPPbeSsWwczjCHt8i8x5lywfN5ChAjZj_wQ"
  },
  {
    title: "Handcrafted",
    subtitle: "Artisanal household gems",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCywQkPuK-zHm2WEyip8VH2vX7BrL-oGPKO3LQti_1YFDgwdJcx9vMRHC6G5Xn0VfvPnG3AayZUEfX8DM9Y6NgKeuXIIHiHjLXTfdMP3YkNPGcgsAGnAAKk3L5A09zonfOM66PijQ4beDVfU0ueGeMHW46hbGqhgd5AfSzaCoZ4hLMxhQ_YPUZ1mpSdD5JL-uv5ybPsFEtS6uW9aWkIekOYPOnk_QP_u2gemBw89g1JvcYSW2qWlchaPg"
  },
  {
    title: "Daily Essentials",
    subtitle: "High-quality staples",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5yiCsC9DVROfdF_f0EDSDe-G9fnWS2Ikpl1XImgcuyWypFpdBxl2Vgvm7-JwgE_eEdDSQdhf-5NLKCzaBGxb7Bi5hIvGoUnqEalC0Jnl47sWNqTqPMVDXyAtrPFIG5Hx5_psuEtf8O8hhEzXTdxfDl1hWlvc0hkdE9ZXMZey4CmGgRBeDmRx0pGGe2wakwp2e5wV3YDxXiFpKTmqsv5vuANd2hDWUhgN9QQS8bj5X6KM4G7zqDLfACw"
  },
  {
    title: "Local Bakeries",
    subtitle: "Baked fresh daily",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIXKWOsC5YaAY0_EVvhTofBtqZM0_HuGXcWVQv1iFBjttIBWmfuT_lZcYy54aeD-jm4_xN3PvoGLTuSZFwzEUpUsz981hAiApc5zvr2XSBxe-8u5fBHYQAM2X8iFF79EMEqMQOSPWrCRxJZ6-Xe7bGX7TJKIxc0ci-5D2ejgxzMjotCeaeB7d6916e9-P4FF5nRJ4O4feI71Ww46Dxto4Aa-IaZozX1zcoE3p9uoDROnSYzgwXO_L2HQ"
  }
];

export function Categories() {
  return (
    <section className="py-xxxl">
      <div className="max-w-max-width mx-auto px-margin-desktop">
        <FadeIn>
          <div className="flex flex-col md:flex-row justify-between items-end mb-xxl">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-base">Shop by Category</h2>
              <p className="text-secondary">Everything you need, sourced from just around the corner.</p>
            </div>
            <a className="hidden md:block text-primary font-label-md border-b border-primary pb-1" href="#">View all Categories</a>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg">
          {categories.map((cat, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="group relative rounded-nearmart overflow-hidden h-80 card-hover transition-all duration-300 cursor-pointer">
                <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={cat.title} src={cat.img} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-lg left-lg">
                  <p className="text-white font-headline-sm">{cat.title}</p>
                  <p className="text-white/80 text-label-sm">{cat.subtitle}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
