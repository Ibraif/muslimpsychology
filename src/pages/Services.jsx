import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import PageWrapper from '@/components/PageWrapper';
import ParallaxSection from '@/components/ParallaxSection';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      title: 'Individual Therapy',
      text: 'One-to-one sessions centered on faith, science, and your lived context.',
      image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=1400&auto=format&fit=crop'
    },
    {
      title: 'Workshops & Groups',
      text: 'Community-based learning and support grounded in Qur’anic insights.',
      image: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1400&auto=format&fit=crop'
    },
    {
      title: 'Coaching Programs',
      text: 'Structured, goal-oriented plans with neuroscience-informed practices.',
      image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1400&auto=format&fit=crop'
    },
  ];

  return (
    <PageWrapper>
      <Helmet>
        <title>Services — Muslim Psychology</title>
        <meta name="description" content="Therapy, workshops, and coaching programs aligned with Islamic values and modern psychology." />
      </Helmet>

      {/* S1: Banner */}
      <ParallaxSection
        bgColor="bg-background"
        bgImage="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop"
        speed={0.2}
        className="px-6"
      >
        <div className="max-w-6xl mx-auto py-24">
          <motion.h1
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.55 }}
            className="text-5xl md:text-6xl font-serif font-bold"
          >
            Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.06 }}
            className="text-lg text-foreground/70 mt-4 max-w-prose"
          >
            Evidence-based, compassion-first care — tailored for you and your community.
          </motion.p>
        </div>
      </ParallaxSection>

      {/* S2: Cards */}
      <ParallaxSection bgColor="bg-secondary" speed={0.18} className="px-6">
        <div className="max-w-6xl mx-auto py-24 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.45, delay: i * 0.06 }}
              className="rounded-2xl border bg-card overflow-hidden"
            >
              <div className="h-48 overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-foreground/70 mb-4">{s.text}</p>
                <Link to="/book-session"><Button size="sm">Book</Button></Link>
              </div>
            </motion.article>
          ))}
        </div>
      </ParallaxSection>

      {/* S3: CTA */}
      <ParallaxSection bgColor="bg-background" speed={0.16} className="px-6">
        <div className="max-w-4xl mx-auto text-center py-24">
          <motion.h2
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.55 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
          >
            Ready to begin?
          </motion.h2>
          <p className="text-lg text-foreground/70 mb-8">
            Take the first step with a warm, private consultation.
          </p>
          <Link to="/book-session"><Button size="lg">Book a Session</Button></Link>
        </div>
      </ParallaxSection>
    </PageWrapper>
  );
};

export default Services;
