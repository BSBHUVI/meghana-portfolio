import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  HiCode, 
  HiDatabase, 
  HiGlobeAlt, 
  HiCog, 
  HiLightBulb, 
  HiUsers, 
  HiTrendingUp
} from 'react-icons/hi';
import { 
  SiPython, 
  SiJavascript, 
  SiReact, 
  SiAngular, 
  SiMysql, 
  SiMongodb,
  SiHtml5,
  SiGit,
  SiVisualstudiocode
} from 'react-icons/si';
import { technicalSkills, keySkills } from '../data/portfolio';

const Skills: React.FC = () => {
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
        staggerChildren: 0.1,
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

  const skillIconMap: { [key: string]: React.ElementType } = {
    'Python 3': SiPython,
    'JavaScript': SiJavascript,
    'TypeScript': SiJavascript,
    'React': SiReact,
    'Angular': SiAngular,
    'MySQL': SiMysql,
    'MongoDB': SiMongodb,
    'HTML/CSS': SiHtml5,
    'VS Code': SiVisualstudiocode,
    'Git': SiGit,
  };

  const getCategoryIcon = (category: string) => {
    if (category.includes('Programming')) return HiCode;
    if (category.includes('Frameworks')) return HiCog;
    if (category.includes('Web')) return HiGlobeAlt;
    if (category.includes('Database')) return HiDatabase;
    if (category.includes('Tools')) return HiCog;
    return HiCode;
  };

  const softSkillsIcons: { [key: string]: React.ElementType } = {
    'Web Design': HiGlobeAlt,
    'Leadership': HiUsers,
    'Adaptability': HiTrendingUp,
    'Problem Solving': HiLightBulb,
    'Team Collaboration': HiUsers,
    'Communication': HiUsers,
  };

  const getSkillLevel = (skill: string) => {
    // Mock skill levels - in a real app, this would come from data
    const levels: { [key: string]: number } = {
      'React': 90,
      'JavaScript': 85,
      'Python 3': 80,
      'HTML/CSS': 85,
      'MySQL': 75,
      'MongoDB': 70,
      'Angular': 65,
      'Node.js': 70,
    };
    return levels[skill] || 70;
  };

  return (
    <section id="skills" className="py-20">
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
              Skills & <span className="gradient-text">Expertise</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A comprehensive overview of my technical skills and professional competencies 
              developed through education and hands-on experience.
            </p>
            <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full" />
          </motion.div>

          {/* Technical Skills */}
          <motion.div variants={itemVariants} className="space-y-12">
            <h3 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200 mb-8">
              Technical Skills
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {technicalSkills.map((skillCategory) => {
                const CategoryIcon = getCategoryIcon(skillCategory.category);
                
                return (
                  <motion.div
                    key={skillCategory.category}
                    variants={itemVariants}
                    className="card p-6"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                        <CategoryIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                        {skillCategory.category}
                      </h4>
                    </div>

                    <div className="space-y-4">
                      {skillCategory.items.map((skill, skillIndex) => {
                        const SkillIcon = skillIconMap[skill];
                        const skillLevel = getSkillLevel(skill);
                        
                        return (
                          <div key={skill} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                {SkillIcon && <SkillIcon className="w-4 h-4 text-gray-600 dark:text-gray-300" />}
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                  {skill}
                                </span>
                              </div>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {skillLevel}%
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={(inView || showContent) ? { width: `${skillLevel}%` } : {}}
                                transition={{ delay: 0.1 * skillIndex, duration: 1 }}
                                className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div variants={itemVariants} className="space-y-8">
            <h3 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200">
              Professional Skills
            </h3>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {keySkills.map((skill, index) => {
                const SkillIcon = softSkillsIcons[skill] || HiLightBulb;
                
                return (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={(inView || showContent) ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ scale: 1.05 }}
                    className="card p-6 text-center cursor-pointer group"
                  >
                    <div className="flex flex-col items-center space-y-3">
                      <div className="p-3 bg-gradient-to-r from-primary-100 to-blue-100 dark:from-primary-900/30 dark:to-blue-900/30 rounded-full group-hover:from-primary-200 group-hover:to-blue-200 dark:group-hover:from-primary-800/50 dark:group-hover:to-blue-800/50 transition-all">
                        <SkillIcon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                      </div>
                      <h4 className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {skill}
                      </h4>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Skills Summary */}
          <motion.div variants={itemVariants} className="text-center">
            <div className="bg-gradient-to-r from-primary-50 via-white to-blue-50 dark:from-primary-900/20 dark:via-gray-800 dark:to-blue-900/20 rounded-xl p-8 shadow-lg max-w-5xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">
                Continuous Learning Journey
              </h3>
              
              <div className="grid md:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">5+</div>
                  <div className="text-gray-600 dark:text-gray-300 text-sm">Programming Languages</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">10+</div>
                  <div className="text-gray-600 dark:text-gray-300 text-sm">Technologies</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">4</div>
                  <div className="text-gray-600 dark:text-gray-300 text-sm">Internships</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">3+</div>
                  <div className="text-gray-600 dark:text-gray-300 text-sm">Major Projects</div>
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
                My skill set continues to evolve as I embrace new technologies and methodologies. 
                I believe in the power of continuous learning and staying updated with industry trends 
                to deliver innovative solutions that meet modern challenges.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;