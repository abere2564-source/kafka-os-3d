import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { lettersDatabase } from '../data/kafkaData';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import ModelLoader from './ModelLoader';

export default function VistaMilena() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextLetter = () => setCurrentIndex((prev) => (prev + 1) % lettersDatabase.length);
  const prevLetter = () => setCurrentIndex((prev) => (prev === 0 ? lettersDatabase.length - 1 : prev - 1));

  return (
    <div className="single-view-container">
      <div className="window glass-panel window-letters individual-mode">
        <div className="window-header">
          <span className="dot red"></span><span className="dot yellow"></span><span className="dot green"></span>
        </div>
        <div className="window-content">
          <h2>Cartas a Milena</h2>
          <h3 style={{ border: 'none' }}>Exploración 3D e Intimidad</h3>
          
          <div className="image-container" style={{ height: '55vh' }}>
            {/* Aquí cargamos tu modelo GLB principal */}
            <ModelLoader fileName="libro_usado.glb" zoom={1} autoRotate={true} />
          </div>
          
          <button className="action-btn" onClick={() => setIsOpen(true)}>
            ABRIR CORRESPONDENCIA
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal-content glass-panel" initial={{ scale: 0.8, opacity: 0, y: 50 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.8, opacity: 0, y: 50 }}>
              <button className="close-btn" onClick={() => setIsOpen(false)}><X size={30} /></button>
              
              <div className="carousel-container">
                <button className="nav-arrow" onClick={prevLetter}><ChevronLeft size={40}/></button>
                <motion.div key={currentIndex} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="letter-paper">
                  <p className="typewriter-text">"{lettersDatabase[currentIndex]}"</p>
                  <span className="signature">- F. Kafka a Milena</span>
                </motion.div>
                <button className="nav-arrow" onClick={nextLetter}><ChevronRight size={40}/></button>
              </div>

              <div className="dots-indicator">
                {lettersDatabase.map((_, idx) => (
                  <span key={idx} className={`dot ${idx === currentIndex ? 'active' : ''}`} />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}