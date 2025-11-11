import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Heart, Brain } from 'lucide-react';
import PageWrapper from '@/components/PageWrapper';

const About = () => {
  const credentials = [
    { icon: GraduationCap, title: 'MSc Psychology', description: 'University of East London - Advanced training in psychological theory and practice.' },
    { icon: Award, title: 'Hypnotherapy Practitioner', description: 'Certified in clinical hypnotherapy for behavioral change and emotional healing.' },
    { icon: Brain, title: 'Neuroscience Integration', description: 'Integrating neuroplasticity research with Qur\'anic insights and therapeutic interventions.' },
    { icon: Heart, title: 'Islamic Psychology', description: 'Specializing in bridging Qur\'anic wisdom with modern psychological frameworks for holistic well-being.' }
  ];

  return (
    <PageWrapper>
      <Helmet>
        <title>About - Muslim Psychology | MSc Psychology & Hypnotherapy</title>
        <meta name="description" content="Learn about the founder's background in psychology (MSc), hypnotherapy, and specialization in integrating neuroscience with Islamic studies for transformative mental wellness." />
      </Helmet>

      <section className="bg-emerald-50/30 pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-brand-charcoal mb-6">
            Where Faith Meets Science
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            A journey of integrating modern psychology with timeless Qur'anic wisdom to empower the mind and heal the soul.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8 }} className="h-[550px]">
              <img class="rounded-2xl shadow-xl w-full h-full object-cover" alt="Professional and approachable psychologist in a modern, calm office setting" src="https://images.unsplash.com/photo-1613186267015-46dc938f2b8f" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8 }}>
              <h2 className="text-4xl font-bold text-brand-charcoal mb-6">My Mission</h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>For years, I witnessed a gap between the profound psychological insights within the Qur'an and the modern mental health approaches available to Muslim communities.</p>
                <p>My journey began with a deep curiosity: <span className="font-semibold text-brand-green">How does the Creator's guidance align with what neuroscience reveals about the human brain?</span></p>
                <p>Through rigorous academic training and clinical practice, I discovered that the Qur'an doesn't contradict modern psychology — it enriches it. Concepts like neuroplasticity, gratitude, purpose, and emotional regulation are all beautifully woven into Islamic teachings.</p>
                <p>Today, I help Muslim professionals and thinkers integrate their faith with evidence-based therapeutic approaches, creating a path to healing that honors both revelation and reason.</p>
              </div>
            </motion.div>
          </div>

          <div className="mb-20">
            <h2 className="text-4xl font-bold text-brand-charcoal text-center mb-12">
              Credentials & Expertise
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {credentials.map((cred, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.5, delay: index * 0.1 }} className="bg-emerald-50/40 p-6 rounded-xl border border-emerald-100/80 hover:shadow-lg transition-shadow text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-green to-emerald-600 rounded-full flex items-center justify-center mb-5 mx-auto shadow-sm">
                    <cred.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-charcoal mb-3">{cred.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{cred.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="bg-brand-charcoal text-white rounded-2xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why This Approach Matters
            </h2>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
              Many Muslims struggle to find mental health support that respects their faith while remaining scientifically rigorous. Muslim Psychology bridges this gap — offering therapy that is both evidence-based and spiritually meaningful.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div>
                <p className="text-4xl font-bold text-brand-gold mb-2">1000+</p>
                <p className="text-gray-300">Hours of Clinical Practice</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-brand-gold mb-2">500+</p>
                <p className="text-gray-300">Clients Supported</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-brand-gold mb-2">100+</p>
                <p className="text-gray-300">Educational Resources</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default About;