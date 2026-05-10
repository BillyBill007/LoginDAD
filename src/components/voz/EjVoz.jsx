import React, { useState, useEffect } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const MovimientoVoz = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [message, setMessage] = useState('Esperando...');

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  // Usamos useEffect para analizar el texto EN CUANTO aparece (sin esperar comandos)
  useEffect(() => {
    if (transcript !== '') {
      // Limpiamos el texto: minúsculas, sin puntos y sin espacios extra
      const comando = transcript.toLowerCase().replace(/\./g, "").trim();

      if (comando.includes('arriba')) {
        setPos(prev => ({ ...prev, y: prev.y - 40 }));
        setMessage('Subiendo');
        resetTranscript(); // Limpiamos para que no se repita el movimiento solo
      } else if (comando.includes('abajo')) {
        setPos(prev => ({ ...prev, y: prev.y + 40 }));
        setMessage('Bajando');
        resetTranscript();
      } else if (comando.includes('izquierda')) {
        setPos(prev => ({ ...prev, x: prev.x - 40 }));
        setMessage('Izquierda');
        resetTranscript();
      } else if (comando.includes('derecha')) {
        setPos(prev => ({ ...prev, x: prev.x + 40 }));
        setMessage('Derecha');
        resetTranscript();
      } else if (comando.includes('borrar') || comando.includes('reset')) {
        setPos({ x: 0, y: 0 });
        setMessage('Reseteado');
        resetTranscript();
      }
    }
  }, [transcript, resetTranscript]);

  if (!browserSupportsSpeechRecognition) {
    return <span>Browser doesn't support speech recognition.</span>;
  }

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <p>Microphone: {listening ? 'ON' : 'OFF'}</p>
      
      {/* Usamos el Start de tu ejemplo pero con continuous: true para que no se corte */}
      <button onClick={() => SpeechRecognition.startListening({ continuous: true, language: 'es-ES' })}>
        Start
      </button>
      <button onClick={SpeechRecognition.stopListening}>Stop</button>
      <button onClick={resetTranscript}>Reset Texto</button>

      <div style={{ margin: '20px' }}>
        <p>Escuchando: "<em>{transcript}</em>"</p>
        <p>Acción: <strong>{message}</strong></p>
      </div>

      <div 
        style={{
          width: '80px',
          height: '80px',
          backgroundColor: '#ff6347',
          borderRadius: '12px',
          margin: '50px auto',
          transition: 'transform 0.2s ease-out',
          transform: `translate(${pos.x}px, ${pos.y}px)`,
          boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
        }}
      ></div>
    </div>
  );
};

export default MovimientoVoz;