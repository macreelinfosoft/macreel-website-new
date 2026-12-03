import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { companyInfo } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms & Conditions | Macreel Infosoft Pvt. Ltd.",
  description:
    "Review the Terms & Conditions governing the use of Macreel Infosoft Pvt. Ltd. website, products, and services.",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="w-full bg-soft-grid text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Legal &amp; Compliance
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Terms &amp; Conditions
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            Welcome to {companyInfo.fullName}. We kindly request you to carefully review our Terms &amp; Conditions to prevent any potential conflicts in the future. To maintain the trust of our clients, we prioritize transparency by sharing all relevant terms and conditions below.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb items={[{ label: "Terms & Conditions" }]} />

        <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8 text-sm sm:text-base text-slate-600 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Web Hosting Agreement and Terms of Service
            </h2>
            <p>
              These terms govern your use of the Macreel Infosoft Pvt. Ltd. website (
              <a
                href="https://macreel.co.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
              >
                https://macreel.co.in/
              </a>
              ) and any products or services you purchase from us. Please ensure that you read and agree to all terms before signing up. If you have any questions regarding our services, pricing, or policies, feel free to contact us. Macreel Infosoft Pvt. Ltd. reserves the right to modify its policies and terms at any time. We serve a diverse clientele, and we prioritize their security.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Changes to Packages and Pricing
            </h2>
            <p>
              Macreel Infosoft Pvt. Ltd. reserves the right to modify the prices, services, and packages we offer at any time. The packages, prices, and services listed on our website are subject to change without prior notice. We may increase service prices at our discretion, and new prices will apply to new deals. However, orders placed before any price changes will be honored at the previous rates.
            </p>
            <p>
              Work will commence only after we have received payment in our account. It is your responsibility to provide all necessary information to verify the payment. If we do not hear from you for more than 30 days, the project will be placed on hold. If there is no communication for over 180 days, the project will be considered closed.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Late / Non-Payment
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                To restart a project previously stopped due to late or non-payment, a fee of ₹5000 will be charged.
              </li>
              <li>
                If payment for renewal is delayed or missed, all technical support will be suspended 7 days after the due date.
              </li>
              <li>
                After 14 days of non-payment, your website and related services will be suspended.
              </li>
              <li>
                After 30 days of non-payment, your website and data will be deleted from our systems.
              </li>
              <li>
                In the event of a credit card chargeback or transaction reversal, all your data, including your website and emails, will be immediately deleted.
              </li>
            </ul>
            <p>
              We value our customers and will make every effort to contact you before terminating your services. However, it is your responsibility to ensure that your contact and billing information is accurate.
            </p>
            <p>
              <strong className="text-slate-900">Regular Updates of Details:</strong> We rely on the contact information you provide to reach you. If you do not receive our communications due to outdated contact details, we cannot be held responsible. It is the client&apos;s duty to keep their information up to date, and we will not be liable for any actions taken due to a failure to receive or respond to notices.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Spam Policy</h2>
            <p>
              We enforce a zero-tolerance policy against Unsolicited Commercial Email (UCE) or SPAM on our network. None of our clients may use our network to manage or distribute UCE or SPAM. Resellers of Macreel Infosoft Pvt. Ltd. are also prohibited from hosting or facilitating UCE from other networks. Violations of this policy may result in severe penalties, including immediate termination of services. We will investigate any reported violations and may restrict access to our network during the investigation. If a violation is confirmed, we reserve the right to cancel the account without notice and pursue civil action to cover investigation costs. If the violation is criminal, we may notify law enforcement. First-time violations will incur a ₹5000 administrative fee, with account termination. Repeat violations will incur a ₹7500 fee and immediate account termination. We strongly advise our resellers to implement similar policies for their clients. We do not allow mass mailing from our servers and recommend using third-party services or a dedicated server for such activities.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Prohibited Use of Services and Products
            </h2>
            <p>
              The use of our services is governed by company policies, which all clients must follow. Clients may only use our services and products in ways consistent with their intended purpose, as determined by the company. If you are unsure whether an intended use is permitted, please contact us for clarification.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              General Prohibitions
            </h2>
            <ul className="space-y-3">
              <li>
                <strong className="text-slate-900">Illegal Activities:</strong> The transmission, storage, or dissemination of any data/material/information that violates any law or regulation is strictly prohibited. We reserve the right to cooperate with legal authorities during the investigation of any alleged criminal activity.
              </li>
              <li>
                <strong className="text-slate-900">Harm or Threats to Others:</strong> Clients may not use our services or products to harm or attempt to harm others or to distribute material that promotes physical injury or property destruction.
              </li>
              <li>
                <strong className="text-slate-900">Copyright or Trademark Infringement:</strong> Clients are prohibited from using our services or products to distribute material that infringes on any copyright, patent, trademark, or other proprietary rights of third parties. This includes unauthorized copying of copyrighted material and illegal distribution of software. Clients are also prohibited from collecting or attempting to collect personal information about third parties without their consent.
              </li>
              <li>
                <strong className="text-slate-900">System and Network Abuse:</strong> Violations of system or network security are strictly forbidden and may result in criminal and civil liability. We will take legal action against any activities that attempt to compromise network security, such as introducing malicious programs, disrupting internet communications, or unauthorized access to data. Network monitoring and other activities that disrupt the company&apos;s operations are also prohibited.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Loss of Backup and Data
            </h2>
            <p>
              Using our services is at your own risk. Macreel Infosoft Pvt. Ltd. is not responsible for the data or files stored on your account. You are responsible for maintaining proper backups of your data and files. We perform weekly backups for server restoration purposes, but clients are responsible for their own data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Ownership, Source Code &amp; Hosting Policies
            </h2>
            <ul className="space-y-3">
              <li>
                <strong className="text-slate-900">Web Server:</strong> Complimentary web hosting is provided with our services/packages as stated in the final proposal. However, clients do not own the web server.
              </li>
              <li>
                <strong className="text-slate-900">Content Management System (CMS):</strong> Our CMS is proprietary and not owned by the client. It is used to manage website content and is only available for use on our server.
              </li>
              <li>
                <strong className="text-slate-900">Database Software:</strong> We create our own databases, such as MySQL, which clients do not own. Clients own only their website data and content stored in the database if they have created it.
              </li>
              <li>
                <strong className="text-slate-900">Source Code (Other Custom Programming):</strong> The source code used to develop your website is not owned by the client. It is created by our team and is essential for the functionality of your website. HTML/CSS/JavaScript, which is generated by the source code, is owned by the client after project completion and final payment.
              </li>
              <li>
                <strong className="text-slate-900">Visual Design:</strong> The visual design, including layout and graphical assets, is owned by the client after project completion and final payment.
              </li>
              <li>
                <strong className="text-slate-900">Text Content &amp; Photographs:</strong> The client owns the website text and content they or their authors have created. Clients own any photographs they have taken and provided. Digitized photos used on the website are owned by the client if they provided them.
              </li>
              <li>
                <strong className="text-slate-900">Domain Name:</strong> Clients do not own their domain name, even if they are the registered owner. Domain name registration grants exclusive usage rights until the contract expires but does not confer legal ownership.
              </li>
              <li>
                <strong className="text-slate-900">Legal Ownership of the Website:</strong> Clients do not own the domain name, web server platform, web platform, language, database software, or CMS used to build the website.
              </li>
              <li>
                <strong className="text-slate-900">Conclusion:</strong> Macreel Infosoft Pvt. Ltd. will not share its CMS technology, sub-domains, or web hosting details with clients. We retain ownership of the back-end code, templates, and customized website elements developed by our team. Clients are entitled to receive the HTML/CSS/JavaScript, visual design, and text content after completing the project and receiving final payment.
              </li>
              <li>
                <strong className="text-slate-900">Web Hosting Details:</strong> Maintaining website and server security is our top priority. Therefore, Macreel Infosoft Pvt. Ltd. will not share web hosting credentials with clients. Web hosting is a complimentary service provided with our packages, and we reserve the right to deny the installation of third-party software or CMS on our servers.
              </li>
              <li>
                <strong className="text-slate-900">Domain Details:</strong> Macreel Infosoft Pvt. Ltd. will not share domain credentials with clients unless explicitly requested. If clients insist on managing their control panel, we will provide domain credentials only after receiving a written email acknowledging that the client will be solely responsible for any errors resulting from changes made.
              </li>
              <li>
                <strong className="text-slate-900">Working on Client&apos;s Server:</strong> Websites, portals, or web applications designed and developed by Macreel Infosoft Pvt. Ltd. will not be hosted on a client&apos;s server.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Support</h2>
            <p>
              We value our customers and provide support through email at{" "}
              <a
                href={`mailto:${companyInfo.contact.email}`}
                className="text-primary font-semibold hover:underline"
              >
                {companyInfo.contact.email}
              </a>
              . We offer limited support for third-party software and basic functions such as DNS management and account maintenance. We do not provide support for free add-ons, third-party scripts, or software bugs. Web development, third-party script installation, and day-to-day administration tasks are not the responsibility of Macreel Infosoft Pvt. Ltd. We do, however, assist with initial server setup, including domains, software configuration, and email accounts. For additional support, such as SSL certificates, please contact us.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Privacy Policy</h2>
            <p>
              All information you provide will be used in accordance with applicable laws. Your data is safe with us and will not be shared with third parties without your consent. However, it may be shared within the Macreel Infosoft Pvt. Ltd. group of companies. To improve your browsing experience and facilitate service use, we use temporary cookies. Any updates, modifications, or deletions of your data will only be made with your written consent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Payment and Refund Policy
            </h2>
            <p>
              Macreel Infosoft Pvt. Ltd. accepts payments through standard modes only. Once an order is placed, it cannot be canceled as it is processed immediately. Refunds are not provided under any circumstances. The company does not share content via external media (e.g., CD, pen drive) to avoid technical issues. Clients are solely responsible for credentials and website content once provided. All payments must be made in favor of &ldquo;Macreel Infosoft Pvt. Ltd.&rdquo; We are not liable for any damages resulting from fraudulent transactions with unauthorized individuals or organizations.
            </p>
          </section>
        </div>
      </div>

      <CTASection />
    </main>
  );
}
