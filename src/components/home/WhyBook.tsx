import { motion } from "framer-motion";
import { Shield, UserCheck, MapPin, CreditCard, MessageCircle } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Guaranteed Seat",
    description: "Your seat is reserved before you leave home",
  },
  {
    icon: UserCheck,
    title: "Know Your Driver",
    description: "See who you're travelling with before you pay",
  },
  {
    icon: MapPin,
    title: "Choose Your Park",
    description: "Pick the departure park that suits you best",
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    description: "Pay online with Paystack — fast and protected",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Support",
    description: "Reach us at +234 903 657 3414 [HOURS]",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const WhyBook = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Why Book With Borix
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Built for Your Peace of Mind
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Online booking for Jos ↔ Abuja travel with partner parks and drivers.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-card border border-border/60 rounded-2xl p-6 flex gap-4 items-start hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <benefit.icon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground mb-1">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};