import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container-custom py-12">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <div className="prose prose-gray max-w-3xl">
          <h2>1. Information We Collect</h2>
          <p>
            When you use Borix Express, we may collect:
          </p>
          <ul>
            <li>Personal information: name, phone number, email address</li>
            <li>Travel information: departure/destination, travel dates, selected seats</li>
            <li>Device and usage information: IP address, browser type, operating system</li>
            <li>Transaction information: payment details, booking history</li>
          </ul>

          <h2>2. How We Use Information</h2>
          <p>
            We use the information we collect to:
          </p>
          <ul>
            <li>Process and confirm your bookings</li>
            <li>Communicate with you about your reservations</li>
            <li>Improve our services and user experience</li>
            <li>Prevent fraudulent activities</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>3. Information Sharing</h2>
          <p>
            We may share your information with:
          </p>
          <ul>
            <li>Partnering drivers for trip arrangements</li>
            <li>Partner parks for drop-off/pick-up coordination</li>
            <li>Service providers who assist with our operations</li>
            <li>Legal authorities when required by law</li>
          </ul>

          <h2>4. Data Security</h2>
          <p>
            We implement reasonable security measures to protect your information, including encryption
            for sensitive data transmission. However, no method of transmission over the internet or
            electronic storage is 100% secure.
          </p>

          <h2>5. Cookies and Tracking</h2>
          <p>
            We use cookies and similar tracking technologies to enhance your experience and analyze
            usage patterns. You may control cookie preferences through your browser settings.
          </p>

          <h2>6. Data Retention</h2>
          <p>
            We retain your information for as long as necessary to provide our services and comply
            with legal obligations, typically up to 7 years for financial and booking records.
          </p>

          <h2>7. Your Rights</h2>
          <p>
            You have the right to:
          </p>
          <ul>
            <li>Access and update your personal information</li>
            <li>Request deletion of your data (subject to legal requirements)</li>
            <li>Object to or restrict processing of your data</li>
            <li>Lodge a complaint with regulatory authorities</li>
          </ul>

          <h2>8. International Transfers</h2>
          <p>
            Your information may be transferred to and processed in countries different from your own,
            including Nigeria where our servers are located.
          </p>

          <h2>9. Children's Privacy</h2>
          <p>
            Our services are not intended for individuals under 18 years of age. We do not knowingly
            collect personal information from children under 18.
          </p>

          <h2>10. Changes to Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page
            with an updated effective date.
          </p>

          <h2>11. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at borixexpressltd@gmail.com
            or via WhatsApp at +234 903 657 3414.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}