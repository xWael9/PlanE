'use client';

import { motion } from 'framer-motion';
import {
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiPhone,
  FiMapPin,
} from 'react-icons/fi';
import { IoAirplaneSharp } from 'react-icons/io5';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Blog', href: '#' },
    ],
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'Contact Us', href: '#' },
      { name: 'COVID-19 Updates', href: '#' },
      { name: 'FAQs', href: '#' },
    ],
    services: [
      { name: 'Flights', href: '#' },
      { name: 'Hotels', href: '#' },
      { name: 'Car Rentals', href: '#' },
      { name: 'Travel Insurance', href: '#' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'Sitemap', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: FiFacebook, href: '#', color: 'hover:text-blue-600' },
    { icon: FiTwitter, href: '#', color: 'hover:text-sky-500' },
    { icon: FiInstagram, href: '#', color: 'hover:text-pink-600' },
    { icon: FiLinkedin, href: '#', color: 'hover:text-blue-700' },
  ];

  return (
    <footer className="bg-neutral-900 text-white pt-20 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center space-x-2 mb-4">
                <IoAirplaneSharp className="text-3xl text-primary-400" />
                <span className="text-2xl font-display font-bold">
                  Plan<span className="text-primary-500">E</span>
                </span>
              </div>
              <p className="text-neutral-400 leading-relaxed mb-6">
                Your trusted travel companion for discovering the world's most amazing destinations.
                Premium service, best prices, unforgettable experiences.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <a
                  href="tel:+1234567890"
                  className="flex items-center space-x-3 text-neutral-400 hover:text-white transition-colors"
                >
                  <FiPhone className="text-primary-400" />
                  <span>+1 (234) 567-890</span>
                </a>
                <a
                  href="mailto:info@plane.com"
                  className="flex items-center space-x-3 text-neutral-400 hover:text-white transition-colors"
                >
                  <FiMail className="text-primary-400" />
                  <span>info@plane.com</span>
                </a>
                <div className="flex items-start space-x-3 text-neutral-400">
                  <FiMapPin className="text-primary-400 mt-1" />
                  <span>123 Travel Street, Suite 100<br />New York, NY 10001</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-lg font-bold mb-4 capitalize">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-neutral-400 hover:text-white transition-colors inline-block hover:translate-x-1 duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-neutral-800 pt-12 pb-8"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
              <p className="text-neutral-400">
                Subscribe to get special offers and travel inspiration
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-3 bg-neutral-800 border border-neutral-700 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:border-primary-500 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-colors"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <p className="text-neutral-400 text-sm">
              {currentYear} PlanE. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-3 bg-neutral-800 rounded-full text-neutral-400 transition-colors ${social.color}`}
                  >
                    <Icon className="text-lg" />
                  </motion.a>
                );
              })}
            </div>

            {/* Payment Methods */}
            <div className="flex items-center space-x-3">
              <span className="text-neutral-400 text-sm">We Accept:</span>
              <div className="flex items-center space-x-2">
                {['Visa', 'Mastercard', 'Amex', 'PayPal'].map((method) => (
                  <div
                    key={method}
                    className="px-3 py-1 bg-neutral-800 rounded text-neutral-400 text-xs font-semibold"
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
