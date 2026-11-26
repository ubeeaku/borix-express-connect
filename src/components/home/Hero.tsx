import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMinRoutePrice } from "@/hooks/useMinRoutePrice";

export const Hero = () => {
  const { price, route } = useMinRoutePrice();
  return (
    <section className="relative min-h-screen flex items-center bg-primary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/50 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
            >
              <Star className="w-4 h-4 text-accent" />
              <span className="text-white/90 text-sm font-medium">
                From ₦{price.toLocaleString()} · Jos ↔ Abuja
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4"
            >
              Now booking <span className="text-accent">Jos ↔ Abuja</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-base md:text-lg text-white/80 mb-6 max-w-xl mx-auto lg:mx-0"
            >
              Choose your park and driver, reserve your seat, and pay securely before you travel.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link to="/booking">
                <Button variant="hero" size="xl" className="w-full sm:w-auto">
                  Book a Seat
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/routes">
                <Button variant="hero-outline" size="xl" className="w-full sm:w-auto">
                  How It Works
                </Button>
              </Link>
            </motion.div>

            {/* Features list replacing stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-1 gap-4 mt-12 pt-8 border-t border-white/10 text-left"
            >
              <div className="flex items-center gap-3">
                <Star className="w-5 h-5 text-accent" />
                <p className="text-sm text-white/80">1 Route: Jos ↔ Abuja</p>
              </div>
              <div className="flex items-center gap-3">
                <Star className="w-5 h-5 text-accent" />
                <p className="text-sm text-white/80">Partner parks at both ends</p>
              </div>
              <div className="flex items-center gap-3">
                <Star className="w-5 h-5 text-accent" />
                <p className="text-sm text-white/80">Pay online with Paystack</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Image/Visual - Route graphic showing Jos ↔ Abuja */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              {/* Main Image Container with route graphic overlay */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary to-accent">
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                      <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C8.69 2 6 4.69 6 8v2h12V8c0-3.31-2.69-6-6-6zM6 12v10c0 3.31 2.69 6 6 6h6c3.31 0 6-2.69 6-6V12H6z"/>
                      </svg>
                    </div>
                    <div className="flex items-center justify-center gap-8 text-white mb-6">
                      <div className="text-center">
                        <p className="text-3xl font-bold">Jos</p>
                        <p className="text-sm text-white/70">Plateau State</p>
                      </div>
                      <div className="border-l-2 border-white/50 pl-8">
                        <svg className="w-12 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 100 20">
                          <line x1="0" y1="10" x2="100" y2="10" stroke="currentColor" strokeWidth="2"/>
                          <polygon points="95,5 100,10 95,15" fill="currentColor"/>
                        </svg>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold">Abuja</p>
                        <p className="text-sm text-white/70">FCT</p>
                      </div>
                    </div>
                    <p className="text-white/80 text-sm">Intercity Transport</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};