import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import PageWrapper from '@/components/PageWrapper';
import ParallaxSection from '@/components/ParallaxSection';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <PageWrapper>
      <Helmet>
        <title>Muslim Psychology — Home</title>
        <meta name="description" content="Bridging Qur'anic wisdom with modern psychology and neuroscience for transformative healing." />
      </Helmet>

      {/* SECTION 1: HERO */}
      <ParallaxSection
        bgColor="bg-background"
        bgImage="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop"
        speed={0.25}
        className="px-6"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold leading-[1.05] text-foreground">
              Faith-Aligned <span className="text-primary">Healing</span> & Modern Psychology
            </h1>
            <p className="text-lg md:text-xl text-foreground/70 max-w-prose">
              Evidence-based therapy guided by Qur'anic principles and neuroscience. Warm, minimal, professional.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/book-session"><Button size="lg">Book a Session</Button></Link>
              <Link to="/about"><Button variant="outline" size="lg">Learn More</Button></Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-3xl border overflow-hidden bg-card/70 backdrop-blur"
          >
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop"
              alt="Calm, warm minimal scenery"
              className="w-full h-[420px] object-cover"
            />
          </motion.div>
        </div>
      </ParallaxSection>

      {/* SECTION 2: PILLARS */}
      <ParallaxSection
        bgColor="bg-secondary"
        speed={0.2}
        className="px-6"
      >
        <div className="max-w-7xl mx-auto py-24">
          <motion.h2
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-10"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            Our Pillars
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Qur’anic Wisdom', text: 'Timeless guidance applied with care and nuance.' },
              { title: 'Neuroscience', text: 'Methods grounded in brain-based evidence.' },
              { title: 'Compassionate Practice', text: 'Warm, dignified, culturally attuned support.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border bg-card p-6"
              >
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-foreground/70">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </ParallaxSection>

      {/* SECTION 3: SERVICES PREVIEW */}
      <ParallaxSection
        bgColor="bg-background"
        speed={0.28}
        className="px-6"
      >
        <div className="max-w-7xl mx-auto py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="space-y-5"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold">Therapy & Coaching</h2>
              <p className="text-foreground/70 max-w-prose">
                Individual sessions, workshops, and programs that blend Islamic tradition with modern methods.
              </p>
              <Link to="/services"><Button size="lg">Explore Services</Button></Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl overflow-hidden border"
            >
              <img
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop"
                alt="Warm minimal nature"
                className="w-full h-[420px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </ParallaxSection>

      {/* SECTION 4: CTA */}
      <ParallaxSection
        bgColor="bg-primary/10"
        speed={0.18}
        className="px-6"
      >
        <div className="max-w-4xl mx-auto text-center py-28">
          <motion.h2
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4"
          >
            Ready to start?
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

export default Home;
