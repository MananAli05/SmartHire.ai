import { Search, ShoppingBasket } from "lucide-react";

export function Navbar() {
  return (
    <nav className="w-full sticky top-0 z-50 bg-surface dark:bg-surface-dim border-b border-surface-container-highest dark:border-outline-variant">
      <div className="flex justify-between items-center h-20 px-margin-desktop max-w-max-width mx-auto">
        <div className="flex items-center gap-xxl">
          <a className="text-headline-md font-headline-md font-bold text-primary dark:text-primary-fixed-dim" href="#">NearMart</a>
          <div className="hidden md:flex gap-xl">
            <a className="text-primary dark:text-primary-fixed-dim border-b-2 border-primary pb-1 font-label-md transition-opacity duration-200" href="#">Shop Local</a>
            <a className="text-on-surface-variant dark:text-secondary-fixed-dim hover:text-primary dark:hover:text-primary-fixed-dim transition-colors duration-200 font-label-md" href="#">Categories</a>
            <a className="text-on-surface-variant dark:text-secondary-fixed-dim hover:text-primary dark:hover:text-primary-fixed-dim transition-colors duration-200 font-label-md" href="#">How it Works</a>
          </div>
        </div>
        <div className="flex items-center gap-md">
          <button className="hidden lg:flex items-center px-lg py-sm rounded-nearmart bg-primary-container text-on-primary-container font-label-md transition-all active:opacity-80">
            Join as Merchant
          </button>
          <button className="p-2 text-on-surface-variant">
            <Search size={24} />
          </button>
          <button className="p-2 text-on-surface-variant">
            <ShoppingBasket size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}
