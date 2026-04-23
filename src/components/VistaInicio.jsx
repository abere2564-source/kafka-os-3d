import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { lettersDatabase, categoriesDatabase } from '../data/kafkaData';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import ModelLoader from './ModelLoader';

export default function VistaInicio() {
  const [isOpenLetters, setIsOpenLetters] = useState(false);
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const [selectedWork, setSelectedWork] = useState(null);

  const nextLetter = () => setCurrentLetterIndex((prev) => (prev + 1) % lettersDatabase.length);
  const prevLetter = () => setCurrentLetterIndex((prev) => (prev === 0 ? lettersDatabase.length - 1 : prev - 1));

  return (
    <main className="dashboard">
      
      {/* 1. Ventana: Biografía */}
      <motion.div className="window glass-panel window-bio" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
        <div className="window-header"><span className="dot red"></span><span className="dot yellow"></span><span className="dot green"></span></div>
        <div className="window-content">
          <div className="title-container">
            <h1 className="glitch-text" data-text="KAFKA">KAFKA</h1>
          </div>
          <div className="bio-image-container" style={{ height: '250px', marginBottom: '15px' }}>
            <img src="/kafka-retrato.png" alt="Franz Kafka" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div className="bio-text custom-scroll">
            <h2>El Arquitecto del Absurdo</h2>
            <p><span className="neon-text">N</span>acido el 3 de julio de 1883 en Praga...</p>
            <blockquote className="kafka-quote">"Un libro debe ser el hacha que rompa el mar helado dentro de nosotros."</blockquote>
          </div>
        </div>
      </motion.div>

      {/* 2. Ventana: Obras (Pila de libros + Botones superpuestos) */}
      <motion.div className="window glass-panel window-works" initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
        <div className="window-header"><span className="dot red"></span><span className="dot yellow"></span><span className="dot green"></span></div>
        <div className="window-content">
          <h3>Biblioteca 3D</h3>
          
          {/* Contenedor relativo: el 3D va al fondo, los botones al frente */}
          <div className="stacked-books-container" style={{ position: 'relative', height: '220px', marginTop: '10px' }}>
            
            {/* TRUCO: pointerEvents: 'none' hace que el ratón "atraviese" el 3D para tocar los botones */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <ModelLoader fileName="kafka-pila-obras.glb" zoom={0.8} />
            </div>

            {/* Los botones originales de los lomos */}
            <button className="spine-btn spine-1" onClick={() => setSelectedWork('proceso')}>El Proceso</button>
            <button className="spine-btn spine-2" onClick={() => setSelectedWork('castillo')}>El Castillo</button>
            <button className="spine-btn spine-3" onClick={() => setSelectedWork('desaparecido')}>América</button>
            <button className="spine-btn spine-4" onClick={() => setSelectedWork('metamorfosis')}>Metamorfosis</button>
            <button className="spine-btn spine-5" onClick={() => setSelectedWork('relatos')}>Relatos</button>
          </div>
        </div>
      </motion.div>

      {/* 3. Ventana: Milena */}
      <motion.div className="window glass-panel window-letters" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
        <div className="window-header"><span className="dot red"></span><span className="dot yellow"></span><span className="dot green"></span></div>
        <div className="window-content">
          <div style={{ height: '200px' }}>
            <ModelLoader fileName="libro_usado.glb" />
          </div>
          <button className="action-btn" onClick={() => setIsOpenLetters(true)}>LEER CARTAS</button>
        </div>
      </motion.div>

      {/* 4. Ventana: Biblioteca Inferior (¡LOS 3 LIBROS COMPLETOS!) */}
      <motion.div className="window glass-panel window-library" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
        <div className="window-header"><span className="dot red"></span><span className="dot yellow"></span><span className="dot green"></span></div>
        
        <div className="window-content row-layout">
            <div className="book-card" onClick={() => setSelectedWork('proceso')} style={{ width: '100px', height: '150px' }}>
                <ModelLoader fileName="placeholder-libro2.glb" zoom={1.2} autoRotate={false} />
                <p>El Proceso</p>
            </div>
            
            <div className="book-card" onClick={() => setSelectedWork('metamorfosis')} style={{ width: '100px', height: '150px' }}>
                {/* Puedes cambiar el archivo por tu escarabajo si quieres */}
                <ModelLoader fileName="placeholder-libro3.glb" zoom={1.2} />
                <p>Metamorfosis</p>
            </div>

            <div className="book-card" onClick={() => setSelectedWork('desaparecido')} style={{ width: '100px', height: '150px' }}>
                <ModelLoader fileName="placeholder-libro1.glb" zoom={1.2} />
                <p>América</p>
            </div>
        </div>
      </motion.div>

      {/* MODALES IGUALES */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedWork(null)}>
            <motion.div className="modal-content glass-panel" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setSelectedWork(null)}><X size={30} /></button>
              <h2>{categoriesDatabase[selectedWork].title}</h2>
              <div className="letter-paper" dangerouslySetInnerHTML={{ __html: categoriesDatabase[selectedWork].content }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isOpenLetters && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal-content glass-panel" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}>
              <button className="close-btn" onClick={() => setIsOpenLetters(false)}><X size={30} /></button>
              <div className="carousel-container">
                <button className="nav-arrow" onClick={prevLetter}><ChevronLeft size={40}/></button>
                <motion.div key={currentLetterIndex} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="letter-paper">
                  <p className="typewriter-text">"{lettersDatabase[currentLetterIndex]}"</p>
                  <span className="signature">- F. Kafka a Milena</span>
                </motion.div>
                <button className="nav-arrow" onClick={nextLetter}><ChevronRight size={40}/></button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}