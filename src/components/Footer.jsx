import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Mail, Youtube, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4 col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary text-primary-foreground">
                <Brain className="w-6 h-6" />
              </div>
              <span className="text-xl font-serif font-bold">Muslim Psychology</span>
            </Link>
            <p className="text-sm/6 opacity-80">
              Bridging Qur'anic wisdom with modern psychology and neuroscience for transformative healing.
            </p>
          </div>

          <div className="col-span-1">
            <p className="font-semibold mb-4">Quick Links</p>
            <nav className="space-y-3">
              <Link to="/" className="block text-sm hover:text-primary transition-colors">Home</Link>
              <Link to="/about" className="block text-sm hover:text-primary transition-colors">About</Link>
              <Link to="/services" className="block text-sm hover:text-primary transition-colors">Services</Link>
              <Link to="/articles" className="block text-sm hover:text-primary transition-colors">Articles</Link>
            </nav>
          </div>

          <div className="col-span-1">
            <p className="font-semibold mb-4">Resources</p>
            <nav className="space-y-3">
              <Link to="/youtube" className="block text-sm hover:text-primary transition-colors">YouTube Channel</Link>
              <Link to="/book-session" className="block text-sm hover:text-primary transition-colors">Book a Session</Link>
              <Link to="/contact" className="block text-sm hover:text-primary transition-colors">Contact</Link>
            </nav>
          </div>

          <div className="col-span-1">
            <p className="font-semibold mb-4">Connect</p>
            <div className="flex space-x-4">
              <a href="mailto:info@muslimpsychology.com" aria-label="Email" className="hover:text-primary transition-colors">
                <Mail className="w-6 h-6" />
              </a>
              <a href="https://youtube.com/@muslim.psychology.official" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-primary transition-colors">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-primary transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/30 mt-12 pt-8 text-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} Muslim Psychology. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
