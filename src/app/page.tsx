import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import VehicleSelector from '@/components/VehicleSelector';
import VinSearch from '@/components/VinSearch';
import { ArrowRight, Box, ShieldCheck, Truck } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />

      {/* Brand Marquee */}
      <div className="bg-slate-900 border-y border-slate-800 py-6 overflow-hidden relative z-20">
        <div className="flex animate-marquee whitespace-nowrap">
          {[
            'BOSCH', 'BREMBO', 'MICHELIN', 'NGK', 'CASTROL', 'DENSO', 'HELLA', 'VALEO', 'CONTINENTAL', 'MANN+HUMMEL',
            'BOSCH', 'BREMBO', 'MICHELIN', 'NGK', 'CASTROL', 'DENSO', 'HELLA', 'VALEO', 'CONTINENTAL', 'MANN+HUMMEL'
          ].map((brand, i) => (
            <span key={i} className="mx-12 text-2xl font-black text-slate-700/50 uppercase tracking-widest hover:text-slate-600 transition-colors cursor-default select-none">
              {brand}
            </span>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-12">
        <VehicleSelector />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: VIN Search & Info */}
          <div className="space-y-8">
            <VinSearch />

            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white shadow-xl shadow-blue-500/20 overflow-hidden relative group">
              <div className="relative z-10">
                <h3 className="font-bold text-2xl mb-3">Need Expert Help?</h3>
                <p className="text-blue-100 mb-6 leading-relaxed">Chat with our certified mechanics to find the exact part you need for your specific vehicle.</p>
                <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors shadow-sm">
                  Start Chat Now
                </button>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
            </div>
          </div>

          {/* Right Column: Features / Categories (Placeholder) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Why Shop With Us Cards */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-slate-900">Why Shop With Us?</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 group cursor-default">
                  <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Box size={28} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">OEM Quality</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Genuine parts sourced directly from manufacturers</p>
                </div>

                <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 group cursor-default delay-75">
                  <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Truck size={28} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">Fast Shipping</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Same-day dispatch on orders before 2 PM</p>
                </div>

                <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 group cursor-default delay-100">
                  <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <ShieldCheck size={28} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">Warranty</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Comprehensive 2-year warranty coverage</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">Popular Categories</h3>
                <a href="#" className="text-blue-600 text-sm font-medium flex items-center hover:underline">
                  View All <ArrowRight size={16} className="ml-1" />
                </a>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Brakes', 'Filters', 'Suspension', 'Engine', 'Exhaust', 'Electric', 'Body', 'Cooling'].map((cat) => (
                  <div key={cat} className="group cursor-pointer">
                    <div className="bg-slate-50 h-24 rounded-lg border border-slate-100 flex items-center justify-center group-hover:border-blue-300 group-hover:shadow-md transition-all">
                      <span className="font-medium text-slate-700 group-hover:text-blue-600">{cat}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
