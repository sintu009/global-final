import React from "react";
import { Helmet } from "react-helmet-async";

const PrivacyPolicy = () => {
  return (
    <section className="font-['Roboto'] px-6 md:px-12 py-16 max-w-6xl mx-auto text-[#0A0D17]">
      <Helmet>
        <title>Privacy Policy | Global Assist Inc</title>
        <meta name="description" content="Read the Privacy Policy of Global Assist Inc. Learn how we collect, use, and protect your personal data when you use our virtual assistant services." />
      </Helmet>
      <h1 className="text-4xl md:text-5xl font-bold mb-6">PRIVACY POLICY</h1>
      <p className="mb-6 text-[#444]">
        This Privacy Policy describes Our policies and procedures on the collection, use, and protection of Your
        information when You use the Service. It informs You about Your privacy rights and the measures to
        safeguard Your data under applicable law.
      </p>
      <p className="mb-8 text-[#444]">
        We use Your Personal Data to provide and improve the Service. By using the Service, You agree to the
        collection and use of information in accordance with this Privacy Policy.
      </p>

      <h2 className="text-3xl font-bold mb-4">INTERPRETATION AND DEFINITIONS</h2>

      <h3 className="text-2xl font-bold mt-8 mb-2">Interpretation</h3>
      <p className="mb-6 text-[#444]">
        The words with initial capital letters have meanings defined under the following conditions. These
        definitions apply consistently regardless of singular or plural usage.
      </p>

      <h3 className="text-2xl font-bold mb-2">Definitions</h3>
      <p className="mb-4 text-[#444]">For the purposes of this Privacy Policy:</p>
      <ul className="list-disc list-inside mb-6 text-[#444] space-y-1">
        <li>Account refers to a unique account created for You to access Our Service or parts of Our Service.</li>
        <li>
          Company refers to Global Assist Inc., 5165 Queen Mary Rd – GR-2 Unit #101 Montreal, QC H3W 1X7.
        </li>
        <li>Cookies are small files placed on Your computer or device by a website to store information.</li>
        <li>Country refers to Quebec, Canada.</li>
        <li>Device refers to any device capable of accessing the Service, such as a computer or mobile phone.</li>
        <li>Personal Data is information that relates to an identified or identifiable individual.</li>
        <li>Service refers to the Website.</li>
        <li>
          Usage Data refers to data collected automatically, such as the duration of a page visit.
        </li>
        <li>
          Website refers to Theglobalassist.com, accessible at{" "}
          <a href="https://theglobalassist.com/" className="text-blue-600 underline">https://theglobalassist.com/</a>
        </li>
        <li>
          You means the individual accessing or using the Service, or the company or legal entity represented by
          that individual.
        </li>
      </ul>

      <h2 className="text-3xl font-bold mb-4">COLLECTING AND USING YOUR PERSONAL DATA</h2>

      <h3 className="text-2xl font-bold mb-2">Collecting and Using Your Personal Data</h3>

      <h4 className="text-xl font-semibold mt-6 mb-2">Personal Data</h4>
      <p className="mb-2 text-[#444]">
        When using Our Service, We may ask You to provide personally identifiable information that can be used to
        contact or identify You. This information may include:
      </p>
      <ul className="list-disc list-inside mb-6 text-[#444] space-y-1">
        <li>Email address</li>
        <li>First and last name</li>
        <li>Phone number</li>
      </ul>

      <h4 className="text-xl font-semibold mb-2">Usage Data</h4>
      <p className="mb-2 text-[#444]">Usage Data is collected automatically while using the Service. It may include:</p>
      <ul className="list-disc list-inside mb-6 text-[#444] space-y-1">
        <li>Your Device’s IP address</li>
        <li>Browser type and version</li>
        <li>The pages of Our Service You visit</li>
        <li>Time and date of Your visit</li>
        <li>Time spent on those pages</li>
        <li>Device identifier and diagnostic data</li>
      </ul>
      <p className="mb-6 text-[#444]">
        No mobile information will be shared with third parties/affiliates for marketing/promotional purposes.
        Information sharing to subcontractors in support services, such as customer service is permitted. All other
        use case categories exclude text messaging opt-in data and consent; this information will not be shared
        with any third parties.
      </p>

      <h2 className="text-3xl font-bold mb-4">TRACKING TECHNOLOGIES AND COOKIES</h2>
      <p className="mb-2 text-[#444]">
        We use Cookies and similar technologies to analyze activity and improve Our Service. These may include:
      </p>
      <ul className="list-disc list-inside mb-6 text-[#444] space-y-1">
        <li>Browser Cookies: Files that are stored on Your Device.</li>
        <li>Web Beacons: Small files in emails or webpages for statistical purposes.</li>
      </ul>
      <p className="mb-6 text-[#444]">
        You can manage Cookies through Your browser settings. Note that disabling Cookies may affect functionality.
      </p>

      <h3 className="text-2xl font-bold mb-2">Use of Your Personal Data</h3>
      <p className="mb-2 text-[#444]">The Company may use Personal Data for the following purposes:</p>
      <ul className="list-disc list-inside mb-6 text-[#444] space-y-1">
        <li>To provide and maintain Our Service, including usage monitoring</li>
        <li>To manage Your account, enabling access to features available to registered users</li>
        <li>To fulfill contracts related to purchases or services</li>
        <li>To contact You regarding updates or relevant information</li>
        <li>To manage Your inquiries and requests</li>
        <li>To comply with legal obligations or resolve disputes</li>
      </ul>

      <h3 className="text-2xl font-bold mb-2">Retention of Your Personal Data</h3>
      <p className="mb-6 text-[#444]">
        The Company retains Personal Data as long as necessary to fulfill the purposes outlined in this policy. We
        may retain data for legal compliance or to resolve disputes.
      </p>

      <h3 className="text-2xl font-bold mb-2">Security of Your Personal Data</h3>
      <p className="mb-6 text-[#444]">
        We prioritize the protection of Your Personal Data using commercially reasonable measures. However, no
        method of transmission or storage is completely secure.
      </p>

      <h3 className="text-2xl font-bold mb-2">Children’s Privacy</h3>
      <p className="mb-10 text-[#444]">
        Our services are not directed toward individuals under 13. We do not knowingly collect data from children.
        For any questions or concerns about this Privacy Policy, please contact Us directly.
      </p>
    </section>
  );
};

export default PrivacyPolicy;
