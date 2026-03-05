import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiAcademicCap, HiShieldCheck, HiChartBar, HiBadgeCheck, HiStar } from 'react-icons/hi';
import { certifications } from '../data/portfolio';

const Certifications: React.FC = () => {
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
    if (title.toLowerCase().includes('cyber')) return HiShieldCheck;
    if (title.toLowerCase().includes('data')) return HiChartBar;
    if (title.toLowerCase().includes('simulation')) return HiAcademicCap;
    return HiBadgeCheck;
  };

  const getGradientColor = (index: number) => {
    const colors = [
      'from-red-500 to-pink-500',
      'from-blue-500 to-purple-500',
      'from-green-500 to-emerald-500',
    ];
    return colors[index % colors.length];
  };

  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-gray-800/50">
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
              Certifications & <span className="gradient-text">Achievements</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Professional certifications and specialized training that validate my expertise 
              in data science, cybersecurity, and business analytics.
            </p>
            <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full" />
          </motion.div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => {
              const Icon = getIcon(cert.title);
              
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group"
                >
                  <div className="card p-6 h-full flex flex-col relative overflow-hidden">
                    {/* Background Gradient */}
                    <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${getGradientColor(index)} opacity-10 rounded-bl-full`} />
                    
                    {/* Certificate Header */}
                    <div className="flex items-start gap-3 mb-4 relative z-10">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${getGradientColor(index)} flex-shrink-0`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                          {cert.year}
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 leading-tight group-hover:text-primary-600 transition-colors">
                          {cert.title}
                        </h3>
                      </div>
                    </div>

                    {/* Organization */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2">
                        <HiAcademicCap className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                        <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm">
                          {cert.organization}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="flex-1 mb-6">
                      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                        {cert.description}
                      </p>
                    </div>

                    {/* Certificate Badge */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <HiStar className="w-4 h-4 text-yellow-500" />
                        <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                          Certified
                        </span>
                      </div>
                      <button className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                        View Certificate →
                      </button>
                    </div>

                    {/* Hover Effect Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Certification Highlights */}
          <motion.div variants={itemVariants} className="text-center">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg max-w-5xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">
                Professional Development Focus Areas
              </h3>
              
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto">
                    <HiChartBar className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    Data Science & Analytics
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Advanced skills in data analysis, visualization, and business insights using Python, Pandas, and NumPy.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto">
                    <HiShieldCheck className="w-8 h-8 text-red-600 dark:text-red-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    Cybersecurity
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Understanding of IAM principles, security consulting, and risk assessment methodologies.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                    <HiAcademicCap className="w-8 h-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    Business Intelligence
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Expertise in creating data visualizations and insights to support executive decision-making.
                  </p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-left space-y-3">
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    Key Learning Outcomes
                  </h4>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full" />
                      Data analysis and trend interpretation
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full" />
                      Cybersecurity principles and IAM
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full" />
                      Business intelligence and visualization
                    </li>
                  </ul>
                </div>
                
                <div className="text-left space-y-3">
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    Industry Recognition
                  </h4>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      Tata Consultancy Services simulations
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      BCG job simulation completion
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      Forage platform certifications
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

export default Certifications;