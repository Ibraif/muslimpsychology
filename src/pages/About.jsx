import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import PageWrapper from '@/components/PageWrapper';
import ParallaxSection from '@/components/ParallaxSection';

const About = () => {
  return (
    <PageWrapper>
      <Helmet>
        <title>About — Muslim Psychology</title>
        <meta name="description" content="Our approach blends Qur'anic wisdom with modern psychology and neuroscience." />
      </Helmet>

      {/* S1: Banner */}
      <ParallaxSection
        bgColor="bg-background"
        bgImage="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop"
        speed={0.22}
        className="px-6"
      >
        <div className="max-w-6xl mx-auto py-24 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold">About Us</h1>
            <p className="text-lg text-foreground/70">
              Dignified, culturally aligned mental health support integrating Qur’anic values with evidence-based practice.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl border overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1521123845560-14093637aa7d?q=80&w=1200&auto=format&fit=crop"
              alt="Warm minimal scene"
              className="w-full h-[420px] object-cover"
            />
          </motion.div>
        </div>
      </ParallaxSection>

      {/* S2: Philosophy */}
      <ParallaxSection bgColor="bg-secondary" speed={0.18} className="px-6">
        <div className="max-w-5xl mx-auto py-24 space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-4xl font-serif font-bold"
          >
            Our Philosophy
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.05 }}
            className="text-foreground/80 leading-relaxed max-w-prose"
          >
            Healing is most effective when the mind, heart, and spirit are addressed together. We blend prophetic tradition,
            compassionate presence, and modern science to serve you with excellence.
          </motion.p>
        </div>
      </ParallaxSection>

      {/* S3: Values */}
      <ParallaxSection bgColor="bg-background" speed={0.22} className="px-6">
        <div className="max-w-6xl mx-auto py-24 grid md:grid-cols-3 gap-8">
          {[
            { title: 'Integrity', text: 'Respect, confidentiality, and professionalism at every step.' },
            { title: 'Compassion', text: 'A warm, dignifying space for your story.' },
            { title: 'Excellence', text: 'Evidence-based methods refined with experience and care.' },
          ].map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-2xl border bg-card p-6"
            >
              <h3 className="text-xl font-semibold mb-2">{v.title}</h3>
              <p className="text-foreground/70">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </ParallaxSection>
    </PageWrapper>
  );
};

export default About;
