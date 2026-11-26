import { motion } from "framer-motion";
import { MapPin, Calendar, CreditCard, CheckCircle } from "lucide-react";
import { useMinRoutePrice } from "@/hooks/useMinRoutePrice";

const steps = [
  {
    icon: MapPin,
    title: "Pick Route, Date & Park",
    description: "Select your travel date and choose your departure park.",
    step: 1,
  },
  {
    icon: MapPin,
    title: "Choose Driver & Seat",
    description: "See available drivers, select your preferred seat.",
    step: 2,
  },
  {
    icon: CreditCard,
    title: "Pay Securely Online",
    description: "Complete payment with Paystack. Your seat is reserved.",
    step: 3,
  },
  {
    icon: CheckCircle,
    title: "Confirmation & Travel",
    description: "Show your booking confirmation at the park and ride.",
    step: 4,
  },
];

const cities = ["Jos", "Abuja"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const Features = () => {
  const { price } = useMinRoutePrice();
  return (
    <section className="section-padding bg-gradient-to-b from-background to-muted/40">
      <div className="container-custom">
        {/* How It Works Section - replaces "Why Choose Us" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Book Your Seat in 4 Simple Steps
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Online booking for Jos ↔ Abuja travel with partner parks and drivers.
          </p>
        </motion.div>

        {/* Step cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 mb-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-card border border-border/60 rounded-2xl p-6 flex gap-4 items-start hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <step.icon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-bold text-accent">Step {step.step}</span>
                  <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Where We Operate panel - replaces "Wide Coverage" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary rounded-3xl p-8 md:p-10 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3">Where We Operate</h3>
              <p className="text-white/80 mb-2">
                Partner parks in Jos and Abuja with scheduled departures.
              </p>
              <p className="text-accent font-semibold text-sm">Fares from ₦{price.toLocaleString()}</p>
            </div>
            <ul className="grid grid-cols-2 gap-3">
              {cities.map((city) => (
                <li key={city} className="flex items-center gap-2 text-white/90">
                  <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-sm md:text-base">{city}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};