import { type Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: `Read the Terms and Conditions for using ${siteConfig.name}.`,
};

export default function TermsAndConditionsPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:py-24 md:px-6">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Terms and Conditions
        </h1>
        <p className="mt-4 text-muted-foreground">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </header>

      <div className="prose prose-invert prose-lg max-w-none mx-auto
        prose-headings:font-bold prose-headings:tracking-tighter prose-headings:text-foreground
        prose-h2:text-3xl prose-h3:text-2xl
        prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
        
        <h2>1. Agreement to Terms</h2>
        <p>
          By using our services, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, you may not use our services.
        </p>
        
        <h2>2. Use of Service</h2>
        <p>
          {siteConfig.name} grants you a non-exclusive, non-transferable, revocable license to use our Text-to-Speech service for your personal and commercial projects, subject to the terms below.
        </p>
        
        <h3>Acceptable Use</h3>
        <p>
          You agree not to use the service for any unlawful purpose, or any purpose prohibited by these terms. You may not use the generated audio to create content that is defamatory, hateful, or discriminatory. You are responsible for the content you create and ensure it complies with all applicable laws.
        </p>
        
        <h3>Prohibited Activities</h3>
        <ul>
          <li>Using the service to impersonate any person or entity.</li>
          <li>Generating audio for illegal activities or harmful content.</li>
          <li>Attempting to reverse-engineer, decompile, or otherwise access the source code of our service.</li>
          <li>Overloading our servers or disrupting the service for other users.</li>
        </ul>

        <h2>3. Intellectual Property</h2>
        <p>
          The service and its original content, features, and functionality are and will remain the exclusive property of {siteConfig.name} and its licensors. You retain the rights to the text you provide and the audio files you generate, provided your use complies with our acceptable use policy.
        </p>

        <h2>4. Disclaimers</h2>
        <p>
          The service is provided on an "AS IS" and "AS AVAILABLE" basis. {siteConfig.name} makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
        </p>

        <h2>5. Limitation of Liability</h2>
        <p>
          In no event shall {siteConfig.name}, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the service.
        </p>

        <h2>6. Changes to These Terms</h2>
        <p>
          We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms and Conditions on this page.
        </p>

        <h2>7. Contact Us</h2>
        <p>
          If you have any questions about these Terms, please <Link href="/contact">contact us</Link>.
        </p>
      </div>
    </div>
  );
}
