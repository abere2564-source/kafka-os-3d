export default function VistaCuriosidades() {
  return (
    <div className="single-view-container">
      <div className="window glass-panel individual-mode" style={{ padding: '40px', textAlign: 'center' }}>
        <h2 className="glitch-text" data-text="CURIOSIDADES" style={{ fontSize: '3rem', marginBottom: '10px' }}>CURIOSIDADES</h2>
        <h3 style={{ border: 'none', marginBottom: '30px' }}>Secretos del Autor</h3>
        
        <div className="curiosities-grid">
          <div className="curiosity-card">
            <h3>El Casco de Seguridad</h3>
            <p>Kafka inventó el casco de seguridad civil de fibra dura mientras trabajaba en la aseguradora de accidentes. ¡Incluso ganó una medalla por esto en 1912!</p>
          </div>
          <div className="curiosity-card">
            <h3>Risas en la Tragedia</h3>
            <p>Cuando Kafka le leía a sus amigos los primeros capítulos de "El Proceso", él no paraba de reír a carcajadas.</p>
          </div>
          <div className="curiosity-card">
            <h3>Vegetariano Estricto</h3>
            <p>Era tan fanático del vegetarianismo que una vez, mirando un pez vivo en un acuario, le dijo: "Ahora por fin puedo mirarte en paz, ya no te como".</p>
          </div>
          <div className="curiosity-card">
            <h3>Insomnio Crónico</h3>
            <p>Escribía casi exclusivamente de noche porque odiaba el ruido. Decía que "necesitaba la soledad y el silencio de una tumba" para poder escribir.</p>
          </div>
        </div>
      </div>
    </div>
  );
}