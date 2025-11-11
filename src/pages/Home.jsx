import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, Heart, Sparkles, ArrowRight, BookOpen, Video, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageWrapper from '@/components/PageWrapper';

const Home = () => {
  const features = [
    {
      icon: Brain,
      title: 'Neuroscience Meets Faith',
      description: "Discover how modern neuroscience validates timeless Qur'anic insights about the human mind.",
    },
    {
      icon: Heart,
      title: 'Evidence-Based Healing',
      description: 'Therapeutic approaches grounded in psychology, hypnotherapy, and Islamic wisdom.',
    },
    {
      icon: Sparkles,
      title: 'Transformative Growth',
      description: 'Unlock your potential through neuroplasticity and purposeful behavioral change.',
    },
  ];

  return (
    <PageWrapper>
      <Helmet>
        <title>Muslim Psychology - Where Qur'anic Wisdom Meets Modern Neuroscience</title>
        <meta name="description" content="Explore the intersection of Islamic wisdom and modern psychology. Evidence-based therapy, neuropsychological coaching, and transformative healing for Muslim professionals and thinkers." />
      </Helmet>

      <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden bg-emerald-50/30">
        <div className="absolute inset-0 bg-[url('/img/subtle-pattern.svg')] opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-brand-green px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              <span>Where Revelation Meets Reason</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-brand-charcoal mb-6 leading-tight">
              Qur'anic Wisdom<br />
              <span className="text-brand-green">Meets Neuroscience</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10">
              Discover how modern psychology and neuroscience align with timeless Islamic insights. 
              Transform your mind, heal your heart, and unlock your purpose.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-session">
                <Button size="lg" className="bg-brand-green hover:bg-emerald-800 text-white text-base px-8 py-6 shadow-md hover:shadow-lg transition-shadow">
                  Book Your Session
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="border-gray-300 text-brand-charcoal hover:bg-emerald-50 text-base px-8 py-6 transition-all">
                  Learn More
                </Button>
              </Link>
            </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-4">
              A New Paradigm in Mental Wellness
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Integrating evidence-based psychology with the profound wisdom of the Qur'an for a holistic approach to healing.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-emerald-50/40 p-8 rounded-2xl border border-emerald-100/80 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-brand-green to-emerald-600 rounded-xl flex items-center justify-center mb-6 shadow-sm">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-brand-charcoal mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Your Journey to Clarity Begins Here
              </h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Whether you're seeking emotional healing, behavioral transformation, or a deeper understanding of how your faith aligns with modern science — this is your sanctuary for growth.
              </p>
              <Link to="/services">
                <Button size="lg" className="bg-white text-brand-green hover:bg-gray-100 font-semibold transition-colors">
                  Explore Services
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="relative h-96">
              <img class="rounded-2xl shadow-2xl w-full h-full object-cover" alt="Person in peaceful contemplation and reflection" src="https://images.unsplash.com/photo-1498065051255-a29e218ab016" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-4">
              Explore, Learn, Transform
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Dive deeper into the intersection of faith and science with our curated resources.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0 }} className="bg-emerald-50/40 p-8 rounded-2xl border border-emerald-100/80 hover:shadow-xl transition-all group hover:-translate-y-1">
              <BookOpen className="w-12 h-12 text-brand-green mb-6 group-hover:text-brand-gold transition-colors" />
              <h3 className="text-2xl font-bold text-brand-charcoal mb-4">Read Articles</h3>
              <p className="text-gray-600 mb-6">Explore how Qur'anic wisdom aligns with neuroplasticity, gratitude, and purpose.</p>
              <Link to="/articles" className="text-brand-green font-semibold inline-flex items-center group-hover:text-brand-gold transition-colors">
                Browse Articles <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="bg-emerald-50/40 p-8 rounded-2xl border border-emerald-100/80 hover:shadow-xl transition-all group hover:-translate-y-1">
              <Video className="w-12 h-12 text-brand-green mb-6 group-hover:text-brand-gold transition-colors" />
              <h3 className="text-2xl font-bold text-brand-charcoal mb-4">Watch Videos</h3>
              <p className="text-gray-600 mb-6">Deep dives into psychology, neuroscience, and Islamic insights on our YouTube channel.</p>
              <Link to="/youtube" className="text-brand-green font-semibold inline-flex items-center group-hover:text-brand-gold transition-colors">
                Visit Channel <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-emerald-50/40 p-8 rounded-2xl border border-emerald-100/80 hover:shadow-xl transition-all group hover:-translate-y-1">
              <Calendar className="w-12 h-12 text-brand-green mb-6 group-hover:text-brand-gold transition-colors" />
              <h3 className="text-2xl font-bold text-brand-charcoal mb-4">Book a Session</h3>
              <p className="text-gray-600 mb-6">One-to-one coaching combining therapy, neuroscience, and Qur'anic frameworks.</p>
              <Link to="/book-session" className="text-brand-green font-semibold inline-flex items-center group-hover:text-brand-gold transition-colors">
                Schedule Now <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Home;