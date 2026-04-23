export default function VistaLegado() {
  return (
    <div className="single-view-container">
      <div className="window glass-panel individual-mode" style={{ padding: '50px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <h2 className="glitch-text" data-text="CONCLUSIÓN" style={{ fontSize: '4rem', marginBottom: '15px' }}>CONCLUSIÓN</h2>
        <h3 className="neon-text" style={{ fontSize: '1.8rem', marginBottom: '30px', border: 'none', letterSpacing: '5px' }}>EL LEGADO INMORTAL</h3>
        
        <p style={{ fontSize: '1.25rem', lineHeight: 1.8, maxWidth: '800px', color: 'var(--text-main)', opacity: 0.9, textAlign: 'justify', marginBottom: '30px' }}>
          Franz Kafka nos enseñó que los verdaderos monstruos no tienen escamas ni colmillos; visten traje, llevan sellos de goma y se esconden detrás de laberintos de papel. Su obra sigue viva porque, más de un siglo después, el mundo moderno se siente cada vez más <strong>"kafkiano"</strong>.
        </p>
        <p style={{ fontSize: '1.25rem', lineHeight: 1.8, maxWidth: '800px', color: 'var(--text-main)', opacity: 0.9, textAlign: 'justify' }}>
          Al pedirle a su amigo que quemara todos sus manuscritos, Kafka intentó destruir su propia obra. Irónicamente, esa traición amorosa de Max Brod fue lo que le aseguró la inmortalidad.
        </p>

        <div className="start-sphere" style={{ position: 'relative', marginTop: '50px', bottom: 0, left: 0, transform: 'none', width: '100px', height: '100px', animation: 'float 4s ease-in-out infinite' }}>
          <div className="glowing-orb"><span style={{ fontSize: '1.2rem' }}>FIN</span></div>
        </div>
      </div>
    </div>
  );
}