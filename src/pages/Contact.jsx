import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import PageWrapper from '@/components/PageWrapper';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "🚀 Message Sent (Simulation)!",
      description: "In a real app, this would connect to a backend. You can request Supabase integration next!",
      duration: 5000,
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <PageWrapper>
      <Helmet>
        <title>Contact - Muslim Psychology | Get in Touch</title>
        <meta name="description" content="Contact Muslim Psychology for inquiries about therapy, coaching, or collaboration. Reach out via email or contact form for professional mental health support." />
      </Helmet>

      <section className="bg-emerald-50/30 pt-16 pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-brand-charcoal mb-6">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions? Want to collaborate? We would be delighted to hear from you.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8 }}>
              <h2 className="text-3xl font-bold text-brand-charcoal mb-6">
                Let's Connect
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Whether you have inquiries about our services, wish to discuss collaboration, or simply want to learn more about our approach, please don't hesitate to reach out.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0"><Mail className="w-6 h-6 text-brand-green" /></div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-charcoal mb-1">General Inquiries</h3>
                    <a href="mailto:info@muslimpsychology.com" className="text-brand-green hover:text-brand-gold transition-colors font-medium">info@muslimpsychology.com</a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0"><MessageSquare className="w-6 h-6 text-brand-green" /></div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-charcoal mb-1">WhatsApp (Text Only)</h3>
                    <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-brand-green hover:text-brand-gold transition-colors font-medium">+1 (234) 567-890</a>
                  </div>
                </div>
              </div>
              <div className="mt-12 p-6 bg-emerald-50/40 rounded-2xl border border-emerald-100/80">
                <h3 className="text-xl font-bold text-brand-charcoal mb-2">Response Time</h3>
                <p className="text-gray-600 leading-relaxed">We are committed to responding to all inquiries within 24-48 business hours.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8 }} className="bg-emerald-50/40 p-8 rounded-2xl border border-emerald-100/80">
              <h2 className="text-2xl font-bold text-brand-charcoal mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Your Name *</label><input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all" /></div>
                <div><label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label><input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all" /></div>
                <div><label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">Subject *</label><input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all" /></div>
                <div><label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message *</label><textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows="5" className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all resize-none" placeholder="How can we help you?"></textarea></div>
                <Button type="submit" className="w-full bg-brand-green hover:bg-emerald-800 text-white py-6 text-lg font-semibold shadow-md hover:shadow-lg transition-shadow">
                  Send Message <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Contact;