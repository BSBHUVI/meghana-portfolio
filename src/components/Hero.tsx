import React from 'react';
import { motion } from 'framer-motion';
import { HiDownload, HiMail, HiPhone, HiLocationMarker, HiBadgeCheck } from 'react-icons/hi';
import { FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolio';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 pb-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/20"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-primary-200 to-purple-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-200 to-primary-200 rounded-full opacity-15 blur-3xl"></div>
      
      <div className="container-max section-padding relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          {/* Main Content */}
          <div className="text-center space-y-8">
            {/* Name and Title */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
                <span className="block text-gray-900 dark:text-white">Hi, I'm</span>
                <span className="block bg-gradient-to-r from-primary-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>
              <p className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 font-light">
                {personalInfo.title}
              </p>
            </motion.div>

            {/* Description */}
            <motion.div variants={itemVariants} className="max-w-2xl mx-auto">
              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                Passionate about creating innovative web solutions and contributing to meaningful projects that make a difference.
              </p>
            </motion.div>

            {/* Contact Cards */}
            <motion.div 
              variants={itemVariants}
              className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto"
            >
              <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50 dark:border-gray-700/50">
                <HiLocationMarker className="text-primary-600 mx-auto mb-2" size={24} />
                <p className="text-sm text-gray-600 dark:text-gray-300">{personalInfo.location}</p>
              </div>
              <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50 dark:border-gray-700/50">
                <HiMail className="text-primary-600 mx-auto mb-2" size={24} />
                <p className="text-sm text-gray-600 dark:text-gray-300">Available for opportunities</p>
              </div>
              <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50 dark:border-gray-700/50">
                <HiBadgeCheck className="text-green-600 mx-auto mb-2" size={24} />
                <p className="text-sm text-gray-600 dark:text-gray-300">Ready to collaborate</p>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              variants={itemVariants}
              className="flex justify-center gap-6"
            >
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="group p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300"
              >
                <FaLinkedin size={24} className="text-blue-600 group-hover:text-blue-700" />
              </motion.a>
              <motion.a
                href={`mailto:${personalInfo.email}`}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="group p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300"
              >
                <HiMail size={24} className="text-gray-600 group-hover:text-gray-700 dark:text-gray-300 dark:group-hover:text-gray-200" />
              </motion.a>
            </motion.div>

            {/* CTA Button */}
            <motion.div 
              variants={itemVariants}
              className="flex justify-center items-center"
            >
              <motion.button
                onClick={scrollToContact}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-primary-600 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform transition-all duration-300 hover:from-primary-700 hover:to-purple-700"
              >
                Let's Connect
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="inline-block ml-2"
                >
                  →
                </motion.span>
              </motion.button>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              variants={itemVariants}
              className="pt-16"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: 'easeInOut' 
                }}
                className="flex flex-col items-center text-gray-400 dark:text-gray-500"
              >
                <span className="text-sm mb-2">Scroll to explore</span>
                <div className="w-px h-8 bg-gradient-to-b from-primary-400 to-transparent"></div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;