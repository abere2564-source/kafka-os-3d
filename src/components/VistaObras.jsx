import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { categoriesDatabase } from '../data/kafkaData';
import { X } from 'lucide-react';

export default function VistaObras() {
  // Estado para saber qué libro está seleccionado (null significa que el modal está cerrado)
  const [selectedWork, setSelectedWork] = useState(null);

  // Función rápida para cerrar la ventana
  const closeModal = () => setSelectedWork(null);

  return (
    <div className="single-view-container">
      
      {/* TARJETA PRINCIPAL (La pila de libros) */}
      <div className="window glass-panel window-works individual-mode">
        <div className="window-header">
          <span className="dot red"></span><span className="dot yellow"></span><span className="dot green"></span>
        </div>
        <div className="window-content">
          <h2>Análisis de sus Obras</h2>
          <h3 style={{ border: 'none' }}>Explora las categorías en los lomos</h3>
          <div className="stacked-books-container">
            <img src="/kafka-pila-obras.png" alt="Pila de Libros" />
            {/* Al hacer clic, le pasamos la "llave" exacta que usamos en nuestra base de datos */}
            <button className="spine-btn spine-1" onClick={() => setSelectedWork('proceso')}>El Proceso</button>
            <button className="spine-btn spine-2" onClick={() => setSelectedWork('castillo')}>El Castillo</button>
            <button className="spine-btn spine-3" onClick={() => setSelectedWork('desaparecido')}>América</button>
            <button className="spine-btn spine-4" onClick={() => setSelectedWork('metamorfosis')}>Metamorfosis</button>
            <button className="spine-btn spine-5" onClick={() => setSelectedWork('relatos')}>Relatos</button>
          </div>
        </div>
      </div>

      {/* MODAL EMERGENTE PARA LA SINOPSIS */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeModal} // Si el usuario hace clic afuera de la caja, se cierra
          >
            <motion.div 
              className="modal-content glass-panel"
              initial={{ scale: 0.8, opacity: 0, y: 50 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              onClick={(e) => e.stopPropagation()} // Evita que se cierre si hace clic adentro del texto
            >
              {/* Botón de cerrar con el ícono de Lucide */}
              <button className="close-btn" onClick={closeModal}><X size={30} /></button>
              
              <h2 style={{ color: 'var(--neon-green)', fontSize: '2.5rem', marginBottom: '20px', fontFamily: 'var(--font-serif)' }}>
                {categoriesDatabase[selectedWork].title}
              </h2>
              
              {/* Contenedor del texto con estilo de papel */}
              <div 
                className="letter-paper" 
                style={{ textAlign: 'left', fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-main)', textShadow: 'none', fontFamily: 'var(--font-ui)' }}
                // React usa dangerouslySetInnerHTML para inyectar etiquetas <p> que vienen desde nuestro kafkaData.js
                dangerouslySetInnerHTML={{ __html: categoriesDatabase[selectedWork].content }} 
              />
              
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}