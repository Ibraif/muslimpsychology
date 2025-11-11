import React, { useState, useMemo, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, Clock, Video, Zap, CheckCircle, Sparkles, Lock, PoundSterling } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import PageWrapper from '@/components/PageWrapper';

/**
 * Request form -> sends email to your client using FormSubmit (no backend).
 * First time only, FormSubmit will send a verification email to:
 *   muslim.psyche.official@gmail.com
 * Click "Verify" once, then all future requests will arrive normally.
 */
const FORM_ENDPOINT = "https://formsubmit.co/ajax/muslim.psyche.official@gmail.com";

const BookSession = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    sessionType: '',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef(null);

  const sessionTypes = useMemo(() => ([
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
      description: 'Extended deep-dive session. Recommended for first-timers.'
    },
    {
      icon: CheckCircle,
      title: 'Package (10 Sessions)',
      duration: '10 × 90 minutes (use within 12 months)',
      price: 'Custom',
      originalPrice: '',
      value: 'package-10',
      description: 'Best value for long-term transformation. Pricing confirmed after your request.'
    },
    {
      icon: CheckCircle,
      title: 'Clinical Hypnotherapy',
      duration: 'Coming Soon',
      price: '—',
      originalPrice: '',
      value: 'hypnotherapy',
      description: 'Certified hypnotherapy for transformation. Stay tuned!',
      comingSoon: true
    }
  ]), []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  /** Click a session → preselect + scroll to form */
  const handleSessionSelect = (value, comingSoon) => {
    if (comingSoon) return;
    setFormData(prev => ({ ...prev, sessionType: value }));
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  /** Submit request → email to client (no payment yet) */
  const handleRequestSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.sessionType) {
      toast({
        title: "Missing details",
        description: "Please complete your name, email, and session selection.",
        duration: 3500,
      });
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        name: formData.name,
        email: formData.email,
        message: formData.message || '(no message)',
        sessionType: formData.sessionType,
        _subject: `New Session Request — ${formData.sessionType}`,
        _template: "table",
        _captcha: "false",
      };

      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (data?.success === "true") {
        toast({
          title: "Request sent",
          description: "Your request has been sent. We’ll email next steps and a secure payment link.",
          duration: 5000,
        });
        // reset form
        setFormData({ name: '', email: '', sessionType: '', message: '' });
      } else {
        throw new Error(data?.message || 'Email send failed');
      }
    } catch (err) {
      toast({
        title: "Couldn’t send request",
        description: "Please try again. If it keeps failing, email us directly at muslim.psyche.official@gmail.com",
        duration: 6000,
      });
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageWrapper>
      <Helmet>
        <title>Book a Session - Muslim Psychology</title>
        <meta
          name="description"
          content="Book your 1-to-1 coaching session. View pricing, choose a session and submit your request — we’ll email next steps and a secure payment link."
        />
      </Helmet>

      {/* HERO */}
      <section className="bg-emerald-50/30 pt-16 pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-brand-charcoal mb-6">
            Book Your Session
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Begin your journey toward clarity, healing, and purposeful transformation.
          </p>
        </div>
      </section>

      {/* OFFER */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-16 bg-gradient-to-r from-brand-gold/10 to-brand-green/10 p-8 rounded-2xl border border-brand-gold/20 text-center shadow-lg"
          >
            <Sparkles className="w-10 h-10 mx-auto text-brand-gold mb-4" />
            <h2 className="text-2xl font-bold text-brand-charcoal mb-2">
              Limited Time Offer: Free Double Session
            </h2>
            <p className="text-lg text-gray-700">
              Your first session is a <strong>free 90-minute double session</strong>.
            </p>
          </motion.div>

          {/* SESSION CARDS */}
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-brand-charcoal mb-2">
              Choose Your Session
            </h2>
            <p className="text-gray-600">Click a card to pre-select your choice and go to the request form.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {sessionTypes.map((session, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                onClick={() => handleSessionSelect(session.value, session.comingSoon)}
                className={`p-8 rounded-2xl border flex flex-col cursor-pointer transition hover:shadow-xl ${
                  session.comingSoon ? 'opacity-50 cursor-not-allowed' : 'bg-white'
                }`}
              >
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-brand-green to-emerald-600 shadow-sm">
                  <session.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-brand-charcoal mb-2">
                  {session.title}
                </h3>

                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 text-brand-green text-sm font-semibold">
                    <Clock className="w-4 h-4" />
                    {session.duration}
                  </span>
                  <span className="inline-flex items-center text-sm font-semibold text-brand-charcoal px-2 py-1 rounded-md border bg-emerald-50/60">
                    {session.price}
                  </span>
                  {session.originalPrice && (
                    <span className="text-gray-500 line-through text-xs">{session.originalPrice}</span>
                  )}
                </div>

                <p className="text-gray-600 leading-relaxed">{session.description}</p>
              </motion.div>
            ))}
          </div>

          {/* REQUEST FORM */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-emerald-50/40 p-8 rounded-2xl border border-emerald-100/80 max-w-3xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-brand-charcoal mb-6">Request a Session</h2>

            <form className="space-y-4" onSubmit={handleRequestSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg"
                required
              />

              <select
                name="sessionType"
                value={formData.sessionType}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg"
                required
              >
                <option value="">Select Session…</option>
                <option value="coaching-single">Single Coaching Session — £70 (45 min)</option>
                <option value="coaching-double">Double Coaching Session — £100 (90 min)</option>
                <option value="package-10">Package (10 Sessions) — Custom</option>
              </select>

              <textarea
                name="message"
                placeholder="Message (optional)"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg resize-none"
              />

              <Button type="submit" disabled={submitting} className="w-full py-6 text-lg font-semibold shadow-md">
                {submitting ? 'Sending…' : (
                  <>
                    <Lock className="mr-2 h-5 w-5" />
                    Submit Request
                  </>
                )}
              </Button>

              <p className="text-xs text-gray-500 text-center">
                After review, we’ll email you a secure Stripe payment link. Prices shown are in GBP.
              </p>
            </form>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default BookSession;
