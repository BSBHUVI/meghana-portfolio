import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiCode, HiDatabase, HiGlobeAlt, HiHeart, HiExternalLink, HiEye } from 'react-icons/hi';
import { projects } from '../data/portfolio';

const Projects: React.FC = () => {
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

  const getIcon = (title: string) => {
    if (title.toLowerCase().includes('healthcare')) return HiHeart;
    if (title.toLowerCase().includes('dbms') || title.toLowerCase().includes('taxi')) return HiDatabase;
    if (title.toLowerCase().includes('thrift') || title.toLowerCase().includes('store')) return HiGlobeAlt;
    return HiCode;
  };

  const getGradientColor = (index: number) => {
    const colors = [
      'from-pink-500 to-rose-500',
      'from-blue-500 to-cyan-500',
      'from-purple-500 to-indigo-500',
    ];
    return colors[index % colors.length];
  };

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800/50">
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
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A showcase of my technical projects that demonstrate my skills in full-stack development, 
              database design, and user experience.
            </p>
            <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full" />
          </motion.div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const Icon = getIcon(project.title);
              
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  <div className="card p-6 h-full flex flex-col">
                    {/* Project Header */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${getGradientColor(index)} flex-shrink-0`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2 group-hover:text-primary-600 transition-colors">
                          {project.title}
                        </h3>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {project.year}
                        </div>
                      </div>
                    </div>

                    {/* Project Description */}
                    <div className="flex-1 mb-6">
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div className="space-y-3 mb-6">
                      <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 uppercase tracking-wide">
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={(inView || showContent) ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.05 * techIndex }}
                            className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 rounded-full text-xs font-medium"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Project Highlights */}
          <motion.div variants={itemVariants} className="text-center">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg max-w-5xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">
                Project Development Approach
              </h3>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto">
                    <HiCode className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    Clean Code
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Focus on writing maintainable, well-documented code following best practices and design patterns.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                    <HiDatabase className="w-8 h-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    Database Design
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Implementing normalized database schemas with optimized relationships and efficient queries.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto">
                    <HiGlobeAlt className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    User Experience
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Creating intuitive, responsive interfaces that provide seamless user experiences across devices.
                  </p>
                </div>
              </div>
              
              <div className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-lg">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Each project represents a learning journey where I've applied theoretical knowledge to solve 
                  real-world problems, collaborated with teams, and delivered functional solutions that make a difference.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;