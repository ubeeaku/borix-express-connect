import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container-custom py-12">
        <h1 className="text-3xl font-bold mb-6">Terms of Use</h1>
        <div className="prose prose-gray max-w-3xl">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using the Borix Express booking platform, you agree to be bound by these Terms of Use.
            If you do not agree to all the terms and conditions, you may not use our services.
          </p>

          <h2>2. Services</h2>
          <p>
            Borix Express provides online booking services for intercity transport between Jos and Abuja, Nigeria.
            We connect passengers with independently operated drivers and partner parks. We are a technology platform
            and not a common carrier.
          </p>

          <h2>3. Booking and Payment</h2>
          <p>
            When you book a seat, you are entering into a contract with the driver for transportation services.
            Payment must be completed before your seat is reserved. All fares are in Nigerian Naira (₦).
          </p>

          <h2>4. User Accounts</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account credentials and for all activities
            that occur under your account. Please notify us immediately of any unauthorized use.
          </p>

          <h2>5. Prohibited Activities</h2>
          <p>
            You may not:
          </p>
          <ul>
            <li>Resell or redistribute our services</li>
            <li>Attempt to gain unauthorized access to our systems</li>
            <li>Interfere with or disrupt our services</li>
            <li>Upload or transmit any malicious content</li>
          </ul>

          <h2>6. Intellectual Property</h2>
          <p>
            All content, logos, and materials on this platform are the property of Borix Express Limited or its
            licensors. No license or right is granted to you under any patent, trademark, or copyright.
          </p>

          <h2>7. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, Borix Express shall not be liable for any indirect, incidental,
            special, consequential or punitive damages, or any loss of profits, revenue, data, or business.
          </p>

          <h2>8. Governing Law</h2>
          <p>
            These Terms are governed by the laws of Nigeria. Any disputes shall be resolved in the courts of Jos,
            Plateau State, Nigeria.
          </p>

          <h2>9. Changes to Terms</h2>
          <p>
            We may modify these Terms at any time. Changes will be effective upon posting to our platform.
            Continued use of our services constitutes acceptance of the modified Terms.
          </p>

          <h2>10. Contact Us</h2>
          <p>
            For questions about these Terms, please contact us at borixexpressltd@gmail.com or via WhatsApp at +234 903 657 3414.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}