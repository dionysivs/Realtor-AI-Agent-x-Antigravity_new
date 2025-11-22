import Image from "next/image";
import ChatWidget from "@/components/ChatWidget/ChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full z-50 glass px-6 py-4">
        <div className="container flex justify-between items-center">
          <div className="text-2xl font-bold text-[var(--primary)]">PRESTIGE REALTY</div>
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
            <a href="#" className="hover:text-[var(--primary)] transition-colors">BUY</a>
            <a href="#" className="hover:text-[var(--primary)] transition-colors">SELL</a>
            <a href="#" className="hover:text-[var(--primary)] transition-colors">RENT</a>
            <a href="#" className="hover:text-[var(--primary)] transition-colors">AGENTS</a>
          </div>
          <button className="btn btn-primary">Contact Us</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.png"
            alt="Luxury Home"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Elevate Your <span className="text-[var(--primary)]">Lifestyle</span>
          </h1>
          <p className="text-xl md:text-2xl text-[var(--text-muted)] mb-8 max-w-2xl mx-auto">
            Experience the pinnacle of Toronto real estate with our curated collection of exclusive properties.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="btn btn-primary">View Listings</button>
            <button className="btn glass">Book Consultation</button>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center">Featured Properties</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Listing 1 */}
            <div className="group cursor-pointer">
              <div className="relative h-[400px] rounded-[var(--radius)] overflow-hidden mb-4">
                <Image
                  src="/listing1.png"
                  alt="Modern Condo"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-[var(--primary)] text-black px-3 py-1 rounded-full text-sm font-bold">
                  JUST LISTED
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold mb-1">The One - Penthouse</h3>
                  <p className="text-[var(--text-muted)]">1 Bloor St W, Toronto</p>
                </div>
                <div className="text-[var(--primary)] font-bold text-xl">$12,500,000</div>
              </div>
            </div>

            {/* Listing 2 */}
            <div className="group cursor-pointer">
              <div className="relative h-[400px] rounded-[var(--radius)] overflow-hidden mb-4">
                <Image
                  src="/listing2.png"
                  alt="Victorian House"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold mb-1">Historic Yorkville Estate</h3>
                  <p className="text-[var(--text-muted)]">Hazelton Ave, Toronto</p>
                </div>
                <div className="text-[var(--primary)] font-bold text-xl">$8,900,000</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chat Widget */}
      <ChatWidget />
    </main>
  );
}
