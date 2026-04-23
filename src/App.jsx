import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Sparkles } from 'lucide-react';

// Importamos todas nuestras "piezas de lego"
import VistaInicio from './components/VistaInicio';
import VistaObras from './components/VistaObras';
import VistaCuriosidades from './components/VistaCuriosidades';
import VistaMilena from './components/VistaMilena';
import VistaLegado from './components/VistaLegado';

export default function App() {
  const [currentView, setCurrentView] = useState('inicio');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (window.innerWidth / 2 - e.clientX) / 60,
        y: (window.innerHeight / 2 - e.clientY) / 60
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animación estándar para reutilizar y no escribir tanto código
  const pageVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 }
  };

  return (
    <>
      <div id="space-background"></div>
      
      <motion.div 
        id="inkwell-bg"
        animate={{ x: mousePosition.x, y: mousePosition.y }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        <img src="/kafka-tintero.png" alt="Fondo Tintero Cósmico" />
      </motion.div>

      <nav className="top-nav glass-panel">
        <div className="logo">K.</div>
        <div className="nav-links">
          {['inicio', 'obras', 'curiosidades', 'milena', 'legado'].map((vista) => (
            <button 
              key={vista}
              className={`nav-btn ${currentView === vista ? 'active' : ''}`} 
              onClick={() => setCurrentView(vista)}
            >
              {vista === 'inicio' ? 'Introducción' : vista === 'legado' ? 'Conclusión' : vista.charAt(0).toUpperCase() + vista.slice(1)}
            </button>
          ))}
        </div>
        <div className="user-profile">
          <Sparkles size={16} color="var(--neon-cyan)" />
          <span>Proyecto IA</span>
          <div className="avatar" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
             <User size={20} color="#fff" />
          </div>
        </div>
      </nav>

      <div className="spa-container">
        <AnimatePresence mode="wait">
          
          {currentView === 'inicio' && (
            <motion.section key="inicio" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
              <VistaInicio />
            </motion.section>
          )}

          {currentView === 'obras' && (
            <motion.section key="obras" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
              <VistaObras />
            </motion.section>
          )}

          {currentView === 'curiosidades' && (
            <motion.section key="curiosidades" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
              <VistaCuriosidades />
            </motion.section>
          )}

          {currentView === 'milena' && (
            <motion.section key="milena" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
              <VistaMilena />
            </motion.section>
          )}

          {currentView === 'legado' && (
            <motion.section key="legado" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
              <VistaLegado />
            </motion.section>
          )}

        </AnimatePresence>
      </div>
    </>
  );
}