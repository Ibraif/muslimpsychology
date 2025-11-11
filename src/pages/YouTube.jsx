import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Youtube, ExternalLink, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageWrapper from '@/components/PageWrapper';
import ParallaxSection from '@/components/ParallaxSection';

const YouTubePage = () => {
  const videos = [
    { title: 'Neuroplasticity & Qur’anic Change', description: "How the brain's ability to rewire aligns with Qur'anic teachings.", image: 'https://images.unsplash.com/photo-1567443024551-f3e3cc2be870' },
    { title: 'Shukr & Mental Health', description: 'Evidence supporting the Qur’anic emphasis on gratitude.', image: 'https://images.unsplash.com/photo-1512295767273-ac109ac3acfa' },
    { title: 'Anxiety & Dhikr', description: 'How dhikr and salah impact the nervous system.', image: 'https://images.unsplash.com/photo-1501554728187-ce583db33af7' },
  ];

  return (
    <PageWrapper>
      <Helmet>
        <title>YouTube Channel — Muslim Psychology</title>
        <meta name="description" content="Videos exploring psychology, neuroscience, and Qur'anic insights." />
      </Helmet>

      {/* S1: Hero */}
      <ParallaxSection
        bgColor="bg-background"
        bgImage="https://images.unsplash.com/photo-1495567720989-cebdbdd97913?q=80&w=1600&auto=format&fit=crop"
        speed={0.22}
        className="px-6"
      >
        <div className="max-w-7xl mx-auto py-24 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/15 mb-6">
            <Youtube className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">YouTube Channel</h1>
          <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto mb-8">
            Deep dives into the intersection of Islamic wisdom, psychology, and neuroscience.
          </p>
          <a href="https://youtube.com/@muslim.psychology.official" target="_blank" rel="noopener noreferrer">
            <Button size="lg">
              Visit Channel
              <ExternalLink className="ml-2 w-5 h-5" />
            </Button>
          </a>
        </div>
      </ParallaxSection>

      {/* S2: Featured */}
      <ParallaxSection bgColor="bg-secondary" speed={0.18} className="px-6">
        <div className="max-w-7xl mx-auto py-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-3">Featured Videos</h2>
            <p className="text-foreground/70 max-w-3xl mx-auto">
              Explore accessible, thoughtful content that bridges revelation and reason.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((v, i) => (
              <motion.article
                key={v.title}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border bg-card overflow-hidden group"
              >
                <div className="relative h-48">
                  <img src={`${v.image}?q=80&w=1200&auto=format&fit=crop`} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
                  <p className="text-foreground/70 text-sm">{v.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </ParallaxSection>

      {/* S3: CTA */}
      <ParallaxSection bgColor="bg-background" speed={0.16} className="px-6">
        <div className="max-w-4xl mx-auto text-center py-24">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Subscribe for Weekly Insights</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Join thousands exploring how Islamic wisdom aligns with modern psychology and neuroscience.
          </p>
          <a href="https://youtube.com/@muslim.psychology.official" target="_blank" rel="noopener noreferrer">
            <Button size="lg">
              Subscribe Now
              <Youtube className="ml-2 w-5 h-5" />
            </Button>
          </a>
        </div>
      </ParallaxSection>
    </PageWrapper>
  );
};

export default YouTubePage;
