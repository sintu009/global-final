import React from "react";
import { Helmet } from "react-helmet-async";

const TermsConditions = () => {
  return (
    <section className="font-['Roboto'] px-6 md:px-12 py-16 max-w-6xl mx-auto text-[#0A0D17]">
      <Helmet>
        <title>Terms & Conditions | Global Assist Inc</title>
        <meta name="description" content="Review the Terms and Conditions for using Global Assist Inc's virtual assistant services, including payment terms, refund policy, and confidentiality." />
      </Helmet>
      <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms and Conditions</h1>
      <p className="mb-6 text-[#444]">
        Welcome to The Global Assist. By using our website and services, you agree to the following terms and
        conditions. Please read them carefully before proceeding.
      </p>

      <h2 className="text-2xl font-bold mb-2">1. Services Offered</h2>
      <p className="mb-6 text-[#444]">
        We provide a wide range of services, including but not limited to:
      </p>
      <ul className="list-disc list-inside mb-6 text-[#444] space-y-1">
        <li>Administrative Executive Support</li>
        <li>Medical Virtual Assistance</li>
        <li>Video Editing</li>
        <li>Accounting & Bookkeeping</li>
        <li>Social Media Management</li>
        <li>Leads Generation</li>
        <li>Digital Marketing</li>
        <li>Website & App Development</li>
        <li>Customized CRM Software Development</li>
        <li>Business Development Consulting</li>
        <li>Call Center Support</li>
      </ul>
      <p className="mb-6 text-[#444]">
        All services are subject to availability, project scope, and specific agreements between The Global Assist
        and the client.
      </p>

      <h2 className="text-2xl font-bold mb-2">2. Use of Services</h2>
      <p className="mb-6 text-[#444]">
        By engaging with our services, you agree to provide accurate information and comply with all applicable
        laws and regulations. Misuse of our services, including using them for illegal or unethical purposes, is
        strictly prohibited.
      </p>

      <h2 className="text-2xl font-bold mb-2">3. Payment Terms</h2>
      <ul className="list-disc list-inside mb-6 text-[#444] space-y-1">
        <li>Payments must be made as per the agreed terms outlined in the service agreement or invoice.</li>
        <li>Late payments may incur additional charges.</li>
        <li>Some services may require advance payment or a deposit before commencement.</li>
      </ul>

      <h2 className="text-2xl font-bold mb-2">4. Refund Policy</h2>
      <p className="mb-6 text-[#444]">
        Refunds will be processed based on the nature of the service and the terms outlined in the agreement.
        Non-tangible services, such as virtual assistance or consulting, may not be eligible for refunds once
        work has commenced.
      </p>

      <h2 className="text-2xl font-bold mb-2">5. Confidentiality</h2>
      <p className="mb-6 text-[#444]">
        We value your trust and will take all reasonable measures to protect your confidential information. Any
        data shared with us will only be used for providing agreed-upon services.
      </p>

      <h2 className="text-2xl font-bold mb-2">6. Intellectual Property</h2>
      <p className="mb-6 text-[#444]">
        All deliverables, such as video edits, CRM software, and marketing materials, remain the intellectual
        property of The Global Assist until full payment is received. Upon payment, ownership rights are
        transferred to the client unless otherwise specified.
      </p>

      <h2 className="text-2xl font-bold mb-2">7. Limitation of Liability</h2>
      <p className="mb-6 text-[#444]">
        While we strive for excellence, The Global Assist will not be held liable for any indirect, incidental,
        or consequential damages arising from the use of our services.
      </p>

      <h2 className="text-2xl font-bold mb-2">8. Termination of Services</h2>
      <p className="mb-6 text-[#444]">
        We reserve the right to terminate services in the event of non-payment, breach of agreement, or misuse of
        our offerings.
      </p>

      <h2 className="text-2xl font-bold mb-2">9. Amendments</h2>
      <p className="mb-6 text-[#444]">
        The Global Assist reserves the right to update these terms and conditions at any time. Clients will be
        notified of any significant changes.
      </p>

      <h2 className="text-2xl font-bold mb-2">10. Contact Information</h2>
      <p className="mb-1 text-[#444]">If you have questions about these terms or our services, please contact us at:</p>
      <p className="text-[#444]">Email: <a href="mailto:info@theglobalassist.com" className="text-blue-600 underline">info@theglobalassist.com</a></p>
      <p className="text-[#444]">Phone: +1 514-700-7280</p>
    </section>
  );
};

export default TermsConditions;
