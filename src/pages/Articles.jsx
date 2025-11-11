import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import PageWrapper from '@/components/PageWrapper';

const Articles = () => {
  const { toast } = useToast();

  const articles = [
    { title: 'Neuroplasticity and Tawbah: The Science of Repentance', excerpt: "Discover how the Islamic concept of repentance aligns perfectly with neuroscience's understanding of brain rewiring and behavioral change.", category: 'Neuroscience', readTime: '8 min read', image: 'Brain neural pathways with glowing connections representing neuroplasticity' },
    { title: "Gratitude in the Qur'an: A Psychological Perspective", excerpt: "Explore how Qur'anic teachings on gratitude (shukr) mirror modern positive psychology research on well-being and mental health.", category: 'Psychology', readTime: '6 min read', image: 'Person writing in a gratitude journal in a peaceful, sunlit room' },
    { title: 'Anxiety and Tawakkul: Trusting the Divine Plan', excerpt: 'Understanding how the Islamic principle of trust in God (Tawakkul) provides a powerful framework for managing anxiety from a psychological standpoint.', category: 'Mental Health', readTime: '10 min read', image: 'A calm person meditating in nature with a serene expression' },
    { title: 'The Neuroscience of Salah: Prayer and Brain Function', excerpt: 'Scientific insights into how the physical and mental aspects of Islamic prayer impact brain activity, focus, and emotional regulation.', category: 'Neuroscience', readTime: '7 min read', image: 'Person in a prayer position with a subtle visualization of brain activity' },
    { title: "Purpose and Meaning: The Qur'anic Framework for a Fulfilling Life", excerpt: "How the Qur'an's teachings on life purpose align with Viktor Frankl's logotherapy and modern existential psychology.", category: 'Psychology', readTime: '9 min read', image: 'A person looking out at a vast horizon, contemplating their life purpose' },
    { title: 'Emotional Regulation Through Dhikr and Contemplation', excerpt: 'The psychological and neurological benefits of remembrance of God (Dhikr) as a tool for emotional balance and mental clarity.', category: 'Mental Health', readTime: '5 min read', image: 'A peaceful meditation scene with prayer beads held gently in hand' }
  ];

  const handleArticleClick = () => {
    toast({
      title: "🚧 Feature in development!",
      description: "Full articles are coming soon. You can request this functionality next! 🚀",
      duration: 5000,
    });
  };

  return (
    <PageWrapper>
      <Helmet>
        <title>Articles - Muslim Psychology | Islamic Wisdom Meets Modern Science</title>
        <meta name="description" content="Explore articles on neuroplasticity, gratitude, anxiety, and purpose from an Islamic psychological perspective. Evidence-based insights bridging Qur'anic wisdom and modern science." />
      </Helmet>

      <section className="bg-emerald-50/30 pt-16 pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-brand-charcoal mb-6">
            Insights & Articles
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Exploring the intersection of Qur'anic wisdom, psychology, and neuroscience.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={handleArticleClick}
                className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden hover:shadow-xl transition-all cursor-pointer group flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={article.title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-3">
                     <span className="bg-emerald-100 text-brand-green px-3 py-1 rounded-full text-xs font-semibold">
                      {article.category}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-brand-charcoal mb-3 group-hover:text-brand-green transition-colors flex-grow">
                    {article.title}
                  </h2>
                   <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mt-auto">
                     <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                    </div>
                    <div className="flex items-center text-brand-green font-semibold group-hover:text-brand-gold transition-colors">
                      Read More <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-emerald-50/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <BookOpen className="w-16 h-16 text-brand-green mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-brand-charcoal mb-4">
              Stay Updated
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              New articles exploring the intersection of faith and science are published regularly. Subscribe to never miss an insight.
            </p>
            {/* Newsletter signup could go here */}
        </div>
      </section>
    </PageWrapper>
  );
};

export default Articles;