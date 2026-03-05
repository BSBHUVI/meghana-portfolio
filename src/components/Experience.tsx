import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiBriefcase, HiCode, HiUsers, HiChartBar, HiLightBulb } from 'react-icons/hi';
import { internships } from '../data/portfolio';

const Experience: React.FC = () => {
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

  const getIcon = (company: string) => {
    const iconMap: { [key: string]: React.ElementType } = {
      'Syntex Hub': HiCode,
      'Rooman Technologies': HiUsers,
      'DevMinds': HiLightBulb,
      'Vemana Institute of Technology': HiChartBar,
    };
    return iconMap[company] || HiBriefcase;
  };

  const getGradientColor = (index: number) => {
    const colors = [
      'from-blue-500 to-blue-600',
      'from-purple-500 to-purple-600',
      'from-green-500 to-green-600',
      'from-orange-500 to-orange-600',
    ];
    return colors[index % colors.length];
  };

  return (
    <section id="experience" className="py-20">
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
              Professional <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Through diverse internships, I've gained valuable hands-on experience in web development, 
              data analysis, and collaborative software development.
            </p>
            <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full" />
          </motion.div>

          {/* Experience Cards */}
          <div className="space-y-8">
            {internships.map((exp, index) => {
              const Icon = getIcon(exp.company);
              
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative"
                >
                  <div className="card p-6 md:p-8 hover:shadow-xl transition-all duration-300">
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Icon and Period */}
                      <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-2 flex-shrink-0">
                        <div className={`p-4 rounded-xl bg-gradient-to-r ${getGradientColor(index)}`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="text-center md:text-left">
                          <div className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                            {exp.period}
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 space-y-4">
                        {/* Title and Company */}
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                            {exp.title}
                          </h3>
                          <p className="text-primary-600 dark:text-primary-400 font-semibold text-lg">
                            {exp.company}
                          </p>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {exp.description}
                        </p>

                        {/* Technologies */}
                        {exp.technologies && (
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 uppercase tracking-wide">
                              Technologies & Skills
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.technologies.map((tech, techIndex) => (
                                <motion.span
                                  key={techIndex}
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={(inView || showContent) ? { opacity: 1, scale: 1 } : {}}
                                  transition={{ delay: 0.1 * techIndex }}
                                  className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium"
                                >
                                  {tech}
                                </motion.span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Connecting Line (except for last item) */}
                  {index < internships.length - 1 && (
                    <div className="flex justify-center py-4">
                      <div className="w-px h-8 bg-gradient-to-b from-primary-300 to-transparent" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Experience Summary */}
          <motion.div variants={itemVariants} className="text-center">
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                Key Takeaways from My Experience
              </h3>
              
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    Technical Growth
                  </h4>
                  <ul className="text-gray-600 dark:text-gray-300 space-y-2 text-left">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full" />
                      React.js development and component optimization
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full" />
                      REST API integration and data handling
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full" />
                      Python automation and data visualization
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full" />
                      Full-stack web development
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    Professional Skills
                  </h4>
                  <ul className="text-gray-600 dark:text-gray-300 space-y-2 text-left">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      Team collaboration and communication
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      Project management and delivery
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      Problem-solving and debugging
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      Adaptability to new technologies
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;