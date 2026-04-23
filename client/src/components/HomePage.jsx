import { motion } from 'framer-motion';
import { ArrowRight, FileText, Zap, Shield, Sparkles } from 'lucide-react';
import QuantumLogo from './QuantumLogo';

const HomePage = ({ onStart }) => {
  const features = [
    {
      icon: FileText,
      title: 'Gestion de Documents',
      description: 'Téléchargez et indexez vos documents PDF pour une recherche intelligente'
    },
    {
      icon: Zap,
      title: 'IA Avancée',
      description: 'Technologie RAG avec Gemini pour des réponses précises et contextuelles'
    },
    {
      icon: Shield,
      title: 'Confidentialité',
      description: 'Vos données restent locales, traitement sécurisé et privé'
    }
  ];

  return (
    <div className="homepage-container">
      <div className="homepage-content">
        {/* Corner Frames */}
        <div className="corner-frame corner-tl"></div>
        <div className="corner-frame corner-tr"></div>
        <div className="corner-frame corner-bl"></div>
        <div className="corner-frame corner-br"></div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="homepage-main"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="homepage-logo-section"
          >
            <QuantumLogo size={120} />
            <motion.h1
              className="quantum-title homepage-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              DocAssist
            </motion.h1>
            <motion.p
              className="homepage-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              Assistant Intelligent pour vos Documents
            </motion.p>
          </motion.div>

          <motion.div
            className="homepage-features"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="homepage-feature-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="feature-icon">
                    <Icon size={32} color="var(--primary-light)" />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            <motion.button
              className="homepage-start-button"
              onClick={onStart}
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(138, 43, 226, 0.6)' }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Commencer</span>
              <ArrowRight size={20} />
            </motion.button>
          </motion.div>

          <motion.div
            className="homepage-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7 }}
          >
            <div className="homepage-status">
              <Sparkles size={16} color="var(--primary-light)" />
              <span>Système quantique initialisé</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HomePage;

