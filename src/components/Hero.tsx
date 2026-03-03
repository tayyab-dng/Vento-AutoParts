import Image from 'next/image';

const Hero = () => {
    return (
        <div className="relative bg-slate-900 overflow-hidden min-h-[600px] flex items-center">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80"
                    alt="Modern Garage"
                    fill
                    className="object-cover opacity-40 mix-blend-overlay animate-pulse-slow"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/30" />
            </div>

            {/* Glowing Blob Effect */}
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob mix-blend-screen" />
            <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-blob animation-delay-2000 mix-blend-screen" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-10">
                <div className="lg:w-2/3">
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-6 backdrop-blur-sm">
                        🚀 Premium Auto Parts Catalog
                    </span>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight drop-shadow-lg">
                        Find the Perfect <br />
                        Parts for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Your Machine</span>
                    </h1>
                    <p className="mt-6 text-xl text-slate-300 max-w-2xl leading-relaxed">
                        Instant VIN decoding, precise fitment data, and top-tier components.
                        Start by selecting your vehicle below.
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-500/25 hover:-translate-y-1 active:translate-y-0">
                            Shop Now
                        </button>
                        <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all backdrop-blur-md hover:-translate-y-1">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
