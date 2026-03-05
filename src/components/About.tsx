import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiCode, HiLightBulb, HiUsers, HiTrendingUp } from 'react-icons/hi';
import { personalInfo, keySkills, interests } from '../data/portfolio';

const About: React.FC = () => {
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

  const highlights = [
    {
      icon: HiCode,
      title: 'Technical Excellence',
      description: 'Experienced in modern web technologies including React, Python, and full-stack development.',
    },
    {
      icon: HiLightBulb,
      title: 'Problem Solving',
      description: 'Strong analytical skills with a passion for creating innovative solutions to complex challenges.',
    },
    {
      icon: HiUsers,
      title: 'Team Collaboration',
      description: 'Proven ability to work effectively in teams and communicate technical concepts clearly.',
    },
    {
      icon: HiTrendingUp,
      title: 'Continuous Learning',
      description: 'Committed to staying updated with latest technologies and industry best practices.',
    },
  ];

  return (
    <section id="about" className="py-20">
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
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full" />
          </motion.div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - About Text */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
                  Hello! I'm Meghana
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  {personalInfo.objective}
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  As an Information Science graduate with a CGPA of 7.7, I bring a strong foundation in 
                  computer science principles combined with practical experience in web development, 
                  data analysis, and full-stack development. My internship experiences have shaped me 
                  into a versatile developer who can adapt to different technologies and work effectively 
                  in collaborative environments.
                </p>
              </div>

              {/* Key Skills Preview */}
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                  Key Strengths
                </h4>
                <div className="flex flex-wrap gap-3">
                  {keySkills.map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={(inView || showContent) ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.1 * index }}
                      className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                  When I'm not coding...
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {interests.map((interest, index) => (
                    <motion.div
                      key={interest}
                      initial={{ opacity: 0, x: -20 }}
                      animate={(inView || showContent) ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-center gap-2 text-gray-600 dark:text-gray-300"
                    >
                      <div className="w-2 h-2 bg-primary-600 rounded-full" />
                      <span>{interest}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Highlights Grid */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
                What I Bring
              </h3>
              <div className="grid gap-6">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={highlight.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.1 * index }}
                    className="card p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                        <highlight.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                          {highlight.title}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          {highlight.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;