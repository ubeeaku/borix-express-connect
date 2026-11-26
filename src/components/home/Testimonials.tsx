import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const Testimonials = () => {
  return (
    <section className="section-padding bg-muted/60">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Be One of Our First Passengers
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Join us as we build reliable intercity transport between Jos and Abuja.
          </p>
          <Link to="/booking">
            <Button size="xl" variant="hero">
              Book Now
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};