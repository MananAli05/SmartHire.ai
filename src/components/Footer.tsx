import { Globe, Share2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full py-xxxl bg-surface-container-low dark:bg-surface-container-lowest border-t border-surface-container-highest dark:border-outline-variant">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg px-margin-desktop max-w-max-width mx-auto">
        <div className="col-span-1 md:col-span-1">
          <a className="text-headline-sm font-headline-sm font-bold text-on-surface dark:text-on-surface-variant mb-md block" href="#">NearMart</a>
          <p className="text-body-sm text-secondary mb-lg leading-relaxed">
            Hyperlocal quality, community soul. Connecting neighbors with the finest local artisans.
          </p>
          <div className="flex gap-md">
            <a className="text-secondary hover:text-primary transition-colors" href="#">
              <Globe size={20} />
            </a>
            <a className="text-secondary hover:text-primary transition-colors" href="#">
              <Share2 size={20} />
            </a>
          </div>
        </div>
        
        <div>
          <p className="font-label-md text-on-surface mb-lg">Platform</p>
          <ul className="space-y-sm">
            <li><a className="text-body-sm text-on-surface-variant dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-all duration-300" href="#">About Us</a></li>
            <li><a className="text-body-sm text-on-surface-variant dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-all duration-300" href="#">Merchant Hub</a></li>
            <li><a className="text-body-sm text-on-surface-variant dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-all duration-300" href="#">Local Directory</a></li>
          </ul>
        </div>
        
        <div>
          <p className="font-label-md text-on-surface mb-lg">Community</p>
          <ul className="space-y-sm">
            <li><a className="text-body-sm text-on-surface-variant dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-all duration-300" href="#">Community Guidelines</a></li>
            <li><a className="text-body-sm text-on-surface-variant dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-all duration-300" href="#">Merchant Stories</a></li>
            <li><a className="text-body-sm text-on-surface-variant dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-all duration-300" href="#">Sustainability</a></li>
          </ul>
        </div>
        
        <div>
          <p className="font-label-md text-on-surface mb-lg">Legal</p>
          <ul className="space-y-sm">
            <li><a className="text-body-sm text-on-surface-variant dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-all duration-300" href="#">Terms of Service</a></li>
            <li><a className="text-body-sm text-on-surface-variant dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-all duration-300" href="#">Privacy Policy</a></li>
            <li><a className="text-body-sm text-on-surface-variant dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-all duration-300" href="#">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-max-width mx-auto px-margin-desktop mt-xxxl pt-xl border-t border-surface-container-highest">
        <p className="text-label-sm text-on-surface-variant dark:text-secondary-fixed-dim text-center">
          © 2026 NearMart. Hyperlocal quality, community soul.
        </p>
      </div>
    </footer>
  );
}
