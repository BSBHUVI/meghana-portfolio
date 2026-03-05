import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolio';

const Contact: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
    rootMargin: '50px 0px',
  });

  // Fallback for mobile devices - show content after 2 seconds
  const [showContent, setShowContent] = React.useState(false);
  
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const contactMethods = [
    {
      icon: HiMail,
      title: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      icon: HiPhone,
      title: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      gradient: 'from-green-500 to-green-600',
    },
    {
      icon: HiLocationMarker,
      title: 'Location',
      value: personalInfo.location,
      href: '#',
      gradient: 'from-purple-500 to-purple-600',
    },
  ];

  const socialLinks = [
    {
      icon: FaLinkedin,
      name: 'LinkedIn',
      href: personalInfo.linkedin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      icon: HiMail,
      name: 'Email',
      href: `mailto:${personalInfo.email}`,
      color: 'text-red-600',
      bgColor: 'bg-red-100 dark:bg-red-900/30',
    },
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container-max section-padding">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView || showContent ? "visible" : "hidden"}
          className="space-y-16"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              I'm always excited to discuss new opportunities, collaborate on projects, 
              or simply connect with fellow developers and industry professionals.
            </p>
            <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full" />
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="text-center space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">
                  Let's Connect!
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto">
                  Whether you have a project in mind, want to discuss potential opportunities, 
                  or just want to say hello, I'd love to hear from you. Feel free to reach out 
                  through any of the channels below.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {contactMethods.map((method, index) => (
                  <motion.a
                    key={method.title}
                    href={method.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={(inView || showContent) ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ y: -5 }}
                    className="flex flex-col items-center gap-4 p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className={`p-4 rounded-full bg-gradient-to-r ${method.gradient}`}>
                      <method.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                        {method.title}
                      </div>
                      <div className="text-gray-800 dark:text-gray-200 font-medium group-hover:text-primary-600 transition-colors">
                        {method.value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Social Links */}
              <div className="space-y-6">
                <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                  Follow Me
                </h4>
                <div className="flex justify-center gap-6">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={(inView || showContent) ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-4 rounded-xl ${social.bgColor} ${social.color} hover:shadow-lg transition-all duration-300`}
                    >
                      <social.icon size={28} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;