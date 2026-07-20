import { Truck, ShieldCheck, Headphones } from "lucide-react";

function TopBar() {
  return (
    <div className="bg-gray-900 text-white text-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-2 px-6">

        <div className="flex items-center gap-6">

          <div className="flex items-center gap-2">
            <Truck size={16} />
            <span>Free Shipping over ₹999</span>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <ShieldCheck size={16} />
            <span>Secure Payments</span>
          </div>

        </div>

        <div className="hidden md:flex items-center gap-2">
          <Headphones size={16} />
          <span>24/7 Customer Support</span>
        </div>

      </div>
    </div>
  );
}

export default TopBar;