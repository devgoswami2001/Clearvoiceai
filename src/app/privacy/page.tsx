import { type Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Read the Privacy Policy for ${siteConfig.name} to understand how we collect, use, and protect your data.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:py-24 md:px-6">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Privacy Policy
        </h1>
        <p className="mt-4 text-muted-foreground">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </header>

      <div className="prose prose-invert prose-lg max-w-none mx-auto
        prose-headings:font-bold prose-headings:tracking-tighter prose-headings:text-foreground
        prose-h2:text-3xl prose-h3:text-2xl
        prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
        
        <h2>1. Introduction</h2>
        <p>
          Welcome to {siteConfig.name}. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
        </p>

        <h2>2. Collection of Your Information</h2>
        <p>
          We may collect information about you in a variety of ways. The information we may collect on the Site includes:
        </p>
        <h3>Text and Voice Data</h3>
        <p>
          When you use our Text-to-Speech (TTS) service, we process the text you provide to generate audio. We do not store the text you submit or the audio we generate after the conversion process is complete. All processing is done in-memory and data is discarded immediately.
        </p>
        <h3>Usage Data</h3>
        <p>
          We may automatically collect information about your use of the Site, such as the pages you visit, the features you use, and the time and date of your visits. This data is anonymized and used for analytical purposes to improve our service.
        </p>
        <h3>Contact Information</h3>
        <p>
          If you contact us directly via our contact form, we will collect your name, email address, and the content of your message to respond to your inquiry.
        </p>
        
        <h2>3. Use of Your Information</h2>
        <p>
          Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:
        </p>
        <ul>
          <li>Provide, operate, and maintain our website and TTS service.</li>
          <li>Improve, personalize, and expand our website.</li>
          <li>Understand and analyze how you use our website.</li>
          <li>Respond to your comments, questions, and provide customer service.</li>
          <li>Comply with legal obligations.</li>
        </ul>

        <h2>4. Advertising and Analytics</h2>
        <p>
          We may use third-party advertising companies, such as Google AdSense, to serve ads when you visit the Site. These companies may use information about your visits to this and other websites that are contained in web cookies in order to provide advertisements about goods and services of interest to you. We also use analytics services to monitor and analyze web traffic and can be used to keep track of User behavior.
        </p>

        <h2>5. Your Data Rights (GDPR)</h2>
        <p>
          If you are a resident of the European Economic Area (EEA), you have certain data protection rights. We aim to take reasonable steps to allow you to correct, amend, delete, or limit the use of your Personal Data. If you wish to be informed what Personal Data we hold about you and if you want it to be removed from our systems, please contact us.
        </p>

        <h2>6. Changes to This Privacy Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
        </p>

        <h2>7. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please <Link href="/contact">contact us</Link>.
        </p>
      </div>
    </div>
  );
}
