import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Youtube, Play, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import PageWrapper from '@/components/PageWrapper';

const YouTubePage = () => {
  const { toast } = useToast();

  const videos = [
    { title: 'Understanding Neuroplasticity Through an Islamic Lens', description: "How the brain's ability to rewire aligns with Qur'anic teachings on change and growth.", thumbnail: 'A brain with glowing neural connections and Islamic geometric patterns' },
    { title: 'The Psychology of Gratitude (Shukr) in Islam', description: 'Scientific evidence supporting the Qur\'anic emphasis on thankfulness and its mental health benefits.', thumbnail: 'A person in peaceful gratitude with a soft, natural background' },
    { title: 'Anxiety, Faith, and Neuroscience', description: 'How Islamic practices like dhikr and salah impact the nervous system and reduce anxiety.', thumbnail: 'A calm meditation scene with a visual overlay of brainwaves' },
    { title: "Purpose-Driven Life: A Qur'anic Psychology Perspective", description: 'Finding meaning and direction through the intersection of Islamic wisdom and existential psychology.', thumbnail: 'A person contemplating a sunrise, symbolizing new beginnings and purpose' },
    { title: 'Emotional Healing Through Tawbah (Repentance)', description: 'The neuroscience of repentance and how it facilitates psychological transformation and relief.', thumbnail: 'A scene of peaceful reflection by calm water and soft light' },
    { title: 'Self-Worth in Islam vs. Modern Psychology', description: 'Comparing Islamic teachings on human dignity with contemporary self-esteem research.', thumbnail: 'A confident person portrayed in a professional yet approachable manner' }
  ];

  const handleVideoClick = () => {
    toast({
      title: "🚧 This feature is in development!",
      description: "Video embedding is coming soon. You can request this next! 🚀",
      duration: 5000,
    });
  };

  return (
    <PageWrapper>
      <Helmet>
        <title>YouTube Channel - Muslim Psychology | Videos on Faith & Neuroscience</title>
        <meta name="description" content="Watch in-depth videos exploring psychology, neuroscience, and Qur'anic insights. Educational content bridging Islamic wisdom with modern mental health science." />
      </Helmet>

      <section className="bg-emerald-50/30 pt-16 pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-2xl mb-6">
            <Youtube className="w-10 h-10 text-red-600" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-brand-charcoal mb-6">
            YouTube Channel
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Deep dives into the intersection of Islamic wisdom, psychology, and neuroscience.
          </p>
          <a href="https://youtube.com/@muslim.psychology.official" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white font-semibold shadow-md hover:shadow-lg transition-shadow">
              Visit Channel on YouTube
              <ExternalLink className="ml-2 w-5 h-5" />
            </Button>
          </a>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-charcoal mb-4">
              Featured Videos
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore complex topics that bridge revelation and reason, made accessible for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={handleVideoClick}
                className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={video.title} src="https://images.unsplash.com/photo-1567443024551-f3e3cc2be870" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-red-600/90 rounded-full flex items-center justify-center scale-75 group-hover:scale-100 transition-transform">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand-charcoal mb-3 group-hover:text-brand-green transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {video.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Subscribe for Weekly Insights
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Join thousands of viewers exploring how Islamic wisdom aligns with modern psychology and neuroscience. New videos every week.
            </p>
            <a href="https://youtube.com/@muslim.psychology.official" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white font-semibold text-base px-8 py-6 shadow-md hover:shadow-lg transition-shadow">
                Subscribe Now
                <Youtube className="ml-2 w-5 h-5" />
              </Button>
            </a>
        </div>
      </section>
    </PageWrapper>
  );
};

export default YouTubePage;