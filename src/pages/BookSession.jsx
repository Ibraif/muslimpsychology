import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, Clock, Video, Zap, CheckCircle, Send, Sparkles, Award, MessageSquare } from 'lucide-react'; // Added MessageSquare
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import PageWrapper from '@/components/PageWrapper';

const BookSession = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', sessionType: '', message: '' });

  const sessionTypes = [
    { 
      icon: Video, 
      title: 'Neuro-Islamic Coaching (Single Session)', 
      duration: '45 minutes', 
      price: '£70', 
      originalPrice: '£100',
      value: 'coaching-single',
      description: "A focused one-to-one session integrating neuroscience and Qur'anic frameworks." 
    },
    { 
      icon: Zap, 
      title: 'Neuro-Islamic Coaching (Double Session)', 
      duration: '90 minutes', 
      price: '£100', 
      originalPrice: '£160',
      value: 'coaching-double',
      description: 'An extended session for deeper exploration and breakthroughs. Recommended for first-timers.' 
    },
    { 
      icon: CheckCircle, 
      title: 'Clinical Hypnotherapy', 
      duration: 'Coming Soon!', 
      price: '', 
      originalPrice: '',
      value: 'hypnotherapy',
      description: 'Certified hypnotherapy for behavioral change and transformation. Stay tuned!',
      comingSoon: true
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "🚧 Booking system in progress!",
      description: "A full calendar integration is coming soon. You can request it next! 🚀",
      duration: 5000,
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <PageWrapper>
      <Helmet>
        <title>Book a Session - Muslim Psychology | Schedule Your Consultation</title>
        <meta name="description" content="Book a confidential one-to-one session for neuro-islamic coaching, therapeutic counseling, or clinical hypnotherapy. Transform your mind and heal your heart." />
      </Helmet>

      <section className="bg-emerald-50/30 pt-16 pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-brand-charcoal mb-6">
            Book Your Session
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Begin your journey toward clarity, healing, and purposeful transformation.
          </p>
        </div>
      </section>
      
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-20 bg-gradient-to-r from-brand-gold/10 to-brand-green/10 p-8 rounded-2xl border border-brand-gold/20 text-center shadow-lg"
          >
            <Sparkles className="w-10 h-10 mx-auto text-brand-gold mb-4" />
            <h2 className="text-2xl font-bold text-brand-charcoal mb-2">Limited Time Offer: Free Double Session!</h2>
            <p className="text-lg text-gray-700">
              Your first session is a <strong>free double session (90 minutes)</strong>. You only pay for a single session price to start your transformative journey.
            </p>
          </motion.div>

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-charcoal mb-4">
              Choose Your Session
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 items-stretch">
            {sessionTypes.map((session, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, amount: 0.5 }} 
                transition={{ duration: 0.5, delay: index * 0.1 }} 
                className={`relative bg-white p-8 rounded-2xl border flex flex-col transition-shadow ${session.comingSoon ? 'border-gray-200/80 bg-gray-50' : 'border-gray-200/80 hover:shadow-xl'}`}
              >
                {session.comingSoon && (
                  <div className="absolute top-4 right-4 bg-gray-200 text-gray-600 text-xs font-bold px-3 py-1 rounded-full">COMING SOON</div>
                )}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-sm ${session.comingSoon ? 'bg-gray-300' : 'bg-gradient-to-br from-brand-green to-emerald-600'}`}>
                  <session.icon className={`w-7 h-7 ${session.comingSoon ? 'text-gray-500' : 'text-white'}`} />
                </div>
                <h3 className={`text-2xl font-bold mb-2 ${session.comingSoon ? 'text-gray-500' : 'text-brand-charcoal'}`}>{session.title}</h3>
                <div className={`flex items-center space-x-2 mb-4 ${session.comingSoon ? 'text-gray-400' : 'text-brand-green'}`}>
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-semibold">{session.duration}</span>
                </div>
                {!session.comingSoon && (
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-brand-charcoal">{session.price}</span>
                    <span className="text-gray-500 line-through ml-2">{session.originalPrice}</span>
                  </div>
                )}
                <p className={`leading-relaxed flex-grow ${session.comingSoon ? 'text-gray-500' : 'text-gray-600'}`}>{session.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-brand-charcoal to-gray-800 text-white p-10 rounded-3xl shadow-2xl mb-24 text-center"
          >
            <Award className="w-12 h-12 mx-auto text-brand-gold mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Ultimate Transformation Package</h2>
            <p className="text-5xl font-bold text-white mb-2">£1000</p>
            <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">For <strong>12 Double Sessions</strong>. Commit to your growth with our best value offer.</p>
            <div className="bg-brand-gold/20 text-brand-gold font-semibold px-6 py-3 rounded-lg inline-block">
              Full Money-Back Guarantee!
            </div>
            <p className="text-gray-400 mt-4 text-sm max-w-xl mx-auto">
              If you don't see a tangible improvement after completing the 12 sessions, you get a full refund. No questions asked.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8 }}>
              <h2 className="text-3xl font-bold text-brand-charcoal mb-6">What to Expect</h2>
              <div className="space-y-6">
                <div className="flex space-x-4"><div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0"><Calendar className="w-6 h-6 text-brand-green" /></div><div><h3 className="text-xl font-bold text-brand-charcoal mb-1">Flexible Scheduling</h3><p className="text-gray-600">Choose a time that works for you. Sessions are held via secure video call.</p></div></div>
                <div className="flex space-x-4"><div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0"><CheckCircle className="w-6 h-6 text-brand-green" /></div><div><h3 className="text-xl font-bold text-brand-charcoal mb-1">Confidential & Safe Space</h3><p className="text-gray-600">All sessions are 100% confidential and held in a supportive, non-judgmental environment.</p></div></div>
                <div className="flex space-x-4"><div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0"><MessageSquare className="w-6 h-6 text-brand-green" /></div><div><h3 className="text-xl font-bold text-brand-charcoal mb-1">Personalized Approach</h3><p className="text-gray-600">Each session is tailored to your unique needs, combining evidence-based methods with Islamic wisdom.</p></div></div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8 }} className="bg-emerald-50/40 p-8 rounded-2xl border border-emerald-100/80">
              <h2 className="text-2xl font-bold text-brand-charcoal mb-6">Request a Session</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all" />
                </div>
                <div>
                  <label htmlFor="sessionType" className="block text-sm font-semibold text-gray-700 mb-2">I'm interested in... *</label>
                  <select id="sessionType" name="sessionType" value={formData.sessionType} onChange={handleChange} required className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all">
                    <option value="">Select an option...</option>
                    <option value="coaching-single">Neuro-Islamic Coaching (Single Session)</option>
                    <option value="coaching-double">Neuro-Islamic Coaching (Double Session)</option>
                    <option value="package-12">The Ultimate Transformation Package (12 Sessions)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message (Optional)</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="4" className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all resize-none" placeholder="Tell us briefly what you'd like to work on..."></textarea>
                </div>
                <Button type="submit" className="w-full bg-brand-green hover:bg-emerald-800 text-white py-6 text-lg font-semibold shadow-md hover:shadow-lg transition-shadow">
                  Submit Request <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default BookSession;