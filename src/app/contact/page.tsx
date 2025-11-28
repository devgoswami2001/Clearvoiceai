import { type Metadata } from 'next';
import { Mail, MessageSquare, LifeBuoy } from 'lucide-react';
import { siteConfig } from '@/lib/constants';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Get in touch with the ${siteConfig.name} team. We'd love to hear from you, whether you have a question, feedback, or a support request.`,
};

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 md:py-24 md:px-6">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Contact Us
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          Have questions or feedback? We're here to help.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Send us a message</h2>
            <p className="text-muted-foreground mb-6">
              Use the form to send us a message directly. We typically respond within 24 hours.
            </p>
            <ContactForm />
          </div>
        </div>
        <div className="space-y-8">
          <h2 className="text-2xl font-bold">Other ways to reach us</h2>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-primary/10 text-primary mt-1">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-xl">Email</h3>
              <p className="text-muted-foreground">For general inquiries and support, you can reach us at:</p>
              <a href={`mailto:${siteConfig.contact.email}`} className="text-primary font-medium hover:underline">
                {siteConfig.contact.email}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-primary/10 text-primary mt-1">
              <LifeBuoy className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-xl">Support & Feedback</h3>
              <p className="text-muted-foreground">Have a feature request or encountered a bug? Your feedback helps us improve ClearVoiceAI for everyone.</p>
            </div>
          </div>
           <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-primary/10 text-primary mt-1">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-xl">Social Media</h3>
              <p className="text-muted-foreground">Follow us on our social channels to stay up-to-date with the latest news and features.</p>
               {/* Add social media links here */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
