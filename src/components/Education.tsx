import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiAcademicCap, HiTrendingUp, HiStar } from 'react-icons/hi';
import { education } from '../data/portfolio';

const Education: React.FC = () => {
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

  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return HiAcademicCap;
      case 1:
        return HiTrendingUp;
      default:
        return HiStar;
    }
  };

  const getGradientColor = (index: number) => {
    const colors = [
      'from-primary-500 to-primary-600',
      'from-blue-500 to-blue-600',
      'from-green-500 to-green-600',
    ];
    return colors[index % colors.length];
  };

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-800/50">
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
              My <span className="gradient-text">Education</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              My academic journey has provided me with a strong foundation in computer science and information technology.
            </p>
            <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full" />
          </motion.div>

          {/* Education Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 dark:bg-primary-800 transform md:-translate-x-0.5" />

            {/* Education Items */}
            <div className="space-y-12">
              {education.map((edu, index) => {
                const Icon = getIcon(index);
                const isEven = index % 2 === 0;
                
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className={`relative flex items-center ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 z-10">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${getGradientColor(index)} flex items-center justify-center`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                    </div>

                    {/* Content Card */}
                    <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${isEven ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                      <motion.div
                        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                        animate={(inView || showContent) ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.2 * index }}
                        className="card p-6 hover:shadow-xl transition-all duration-300"
                      >
                        {/* Year Badge */}
                        <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${getGradientColor(index)} mb-4`}>
                          {edu.year}
                        </div>

                        {/* Education Details */}
                        <div className="space-y-3">
                          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                            {edu.degree}
                          </h3>
                          <p className="text-primary-600 dark:text-primary-400 font-semibold">
                            {edu.institution}
                          </p>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-600 dark:text-gray-300">
                              Grade: 
                            </span>
                            <span className="font-semibold text-green-600 dark:text-green-400">
                              {edu.grade}
                            </span>
                          </div>
                        </div>

                        {/* Achievement Indicator */}
                        {index === 0 && (
                          <div className="mt-4 flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400">
                            <HiStar className="w-4 h-4" />
                            <span>Latest Achievement</span>
                          </div>
                        )}
                      </motion.div>
                    </div>

                    {/* Spacer for larger screens */}
                    <div className="hidden md:block md:w-5/12" />
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Education Summary */}
          <motion.div variants={itemVariants} className="text-center">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                Academic Excellence
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Throughout my educational journey, I have maintained consistent academic performance 
                while developing strong problem-solving abilities and technical skills. My Information 
                Science background has provided me with comprehensive knowledge in software development, 
                database management, and system design principles.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">7.7</div>
                  <div className="text-gray-600 dark:text-gray-300">Current CGPA</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">2025</div>
                  <div className="text-gray-600 dark:text-gray-300">Graduation Year</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">4+</div>
                  <div className="text-gray-600 dark:text-gray-300">Years of Learning</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;