import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Refund() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container-custom py-12">
        <h1 className="text-3xl font-bold mb-6">Refund & Cancellation Policy</h1>
        <div className="prose prose-gray max-w-3xl">
          <h2>1. Cancellations by Passengers</h2>
          <p>
            <strong>More than 48 hours before departure:</strong> Full refund available upon cancellation request.
          </p>
          <p>
            <strong>24-48 hours before departure:</strong> 50% refund of the total fare.
          </p>
          <p>
            <strong>Less than 24 hours before departure:</strong> No refund available. Seats may be transferred to another passenger.
          </p>

          <h2>2. Cancellation Process</h2>
          <p>
            To request a cancellation or refund:
          </p>
          <ol>
            <li>Log in to your Borix Express account</li>
            <li>Go to "My Bookings" section</li>
            <li>Select the booking to cancel</li>
            <li>Follow the cancellation prompts</li>
          </ol>

          <h2>3. Driver Cancellations</h2>
          <p>
            If the driver cancels a trip before departure:
          </p>
          <ul>
            <li>You will receive a full refund automatically</li>
            <li>You may rebook on an alternative departure</li>
            <li>Customer support will contact you with options
            </li>
          </ul>

          <h2>4. Trip Modifications</h2>
          <p>
            Changes to departure date or time are subject to availability and may incur modification fees.
            Contact customer support for assistance with modifications.
          </p>

          <h2>5. No-Show Policy</h2>
          <p>
            Failure to show up for your departure without prior cancellation will result in no refund.
            The seat remains reserved and paid for but unused.
          </p>

          <h2>6. Payment Processing Fees</h2>
          <p>
            Refunds are processed to the original payment method. Bank transfer or Paystack processing
            fees may be deducted from refund amounts as permitted by law.
          </p>

          <h2>7. Refund Timeline</h2>
          <p>
            Refunds are typically processed within:
          </p>
          <ul>
            <li>3-7 business days for credit/debit card refunds</li>
            <li>5-10 business days for bank transfers</li>
            <li>Instantly for Paystack wallet refunds</li>
          </ul>

          <h2>8. Disputes and Chargebacks</h2>
          <p>
            If you have a dispute regarding a booking, please contact us first. Filing a chargeback with
            your bank may result in additional fees and delay resolution.
          </p>

          <h2>9. Force Majeure</h2>
          <p>
            In the event of natural disasters, government restrictions, or other circumstances beyond
            our control, we may cancel or modify trips. In such cases, full refunds or alternative
            arrangements will be provided where possible.
          </p>

          <h2>10. Contact Support</h2>
          <p>
            For all refund-related inquiries, contact us via:
          </p>
          <ul>
            <li>Email: borixexpressltd@gmail.com</li>
            <li>WhatsApp: <a href="https://wa.me/2349036573414">+234 903 657 3414</a></li>
          </ul>

          <h2>11. Policy Changes</h2>
          <p>
            We may update this Refund & Cancellation Policy from time to time. Changes will be
            effective upon posting to our platform.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}