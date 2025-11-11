import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, Heart, Sparkles, Target, Shield, Compass, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageWrapper from '@/components/PageWrapper';

const Services = () => {
  const services = [
    {
      icon: Brain,
      title: 'Neuro-Islamic Coaching',
      description: "One-to-one sessions integrating neuroscience, psychology, and Qur'anic frameworks to rewire thought patterns, optimize brain function, and unlock your God-given potential.",
      benefits: ['Neuroplasticity-based interventions', 'Islamic mindfulness practices', 'Cognitive restructuring', 'Purpose-driven goal setting'],
      image: "A minimalist image of a brain with glowing neural pathways, blending into an Islamic geometric pattern."
    },
    {
      icon: Heart,
      title: 'Therapeutic Counseling',
      description: 'Evidence-based psychotherapy for anxiety, depression, trauma, and emotional healing — grounded in both clinical psychology and Islamic wisdom for a holistic recovery.',
      benefits: ['Emotional regulation techniques', 'Trauma-informed care', 'Faith-integrated healing', 'Compassionate, confidential support'],
      image: "A serene image of calm water with ripples, suggesting emotional healing and peace."
    },
    {
      icon: Sparkles,
      title: 'Clinical Hypnotherapy',
      description: 'Certified hypnotherapy for behavioral change, breaking negative patterns, and accessing the subconscious mind for deep, lasting transformation.',
      benefits: ['Habit transformation', 'Anxiety & phobia reduction', 'Confidence building', 'Subconscious reprogramming'],
      image: "An abstract image representing focus and inner depth, perhaps with light rays converging on a central point."
    }
  ];

  const focusAreas = [
    { icon: Target, title: 'Self-Worth & Identity', description: 'Rebuild confidence and discover your authentic self, grounded in faith.' },
    { icon: Shield, title: 'Emotional Healing', description: 'Process trauma and develop healthy coping mechanisms through an integrated approach.' },
    { icon: Compass, title: 'Purpose & Direction', description: 'Align your life with meaningful goals and values inspired by your faith.' },
    { icon: Brain, title: 'Behavioral Change', description: 'Transform habits through neuroplasticity, intention, and spiritual practice.' }
  ];

  return (
    <PageWrapper>
      <Helmet>
        <title>Services - Muslim Psychology | Therapy, Coaching & Hypnotherapy</title>
        <meta name="description" content="One-to-one neuro-islamic coaching, therapeutic counseling, and clinical hypnotherapy. Evidence-based mental health services integrating psychology and Islamic wisdom." />
      </Helmet>

      <section className="bg-emerald-50/30 pt-16 pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-brand-charcoal mb-6">
            Transformative Services
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Evidence-based therapy and coaching that honors your faith and transforms your mind.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
                className="grid md:grid-cols-2 gap-16 items-center"
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-green to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-4xl font-bold text-brand-charcoal mb-5">{service.title}</h2>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`h-96 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                   <img class="rounded-2xl shadow-xl w-full h-full object-cover" alt={service.title + " concept"} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-emerald-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-charcoal mb-4">
              Key Focus Areas
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Specialized support for the challenges you're facing, approached with depth and understanding.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {focusAreas.map((area, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.5, delay: index * 0.1 }} className="bg-white p-8 rounded-xl border border-emerald-100 hover:shadow-lg transition-shadow text-center">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-5 mx-auto">
                  <area.icon className="w-7 h-7 text-brand-green" />
                </div>
                <h3 className="text-xl font-bold text-brand-charcoal mb-3">{area.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{area.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Begin Your Transformation?
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Book a confidential one-to-one session and start your journey toward clarity, healing, and purposeful growth.
            </p>
            <Link to="/book-session">
              <Button size="lg" className="bg-white text-brand-green hover:bg-gray-100 font-semibold text-base px-8 py-6 shadow-md hover:shadow-lg transition-shadow">
                Book Your Session
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Services;