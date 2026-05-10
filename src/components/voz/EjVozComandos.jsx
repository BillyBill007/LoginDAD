import React, { useState, useEffect } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const MovimientoVoz = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [message, setMessage] = useState('Esperando comando...');

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      const frase = transcript.toLowerCase();
      console.log("Escuchado:", frase); 

      if (frase.includes('arriba')) {
        setPos(prev => ({ ...prev, y: prev.y - 50 }));
        setMessage('Subiendo');
        resetTranscript();
      } 
      else if (frase.includes('abajo')) {
        setPos(prev => ({ ...prev, y: prev.y + 50 }));
        setMessage('Bajando');
        resetTranscript();
      } 
      else if (frase.includes('izquierda')) {
        setPos(prev => ({ ...prev, x: prev.x - 50 }));
        setMessage('Izquierda');
        resetTranscript();
      } 
      else if (frase.includes('derecha')) {
        setPos(prev => ({ ...prev, x: prev.x + 50 }));
        setMessage('Derecha');
        resetTranscript();
      }
    }
  }, [transcript, resetTranscript]);

  if (!browserSupportsSpeechRecognition) {
    return <span>El navegador no soporta reconocimiento de voz.</span>;
  }

  const iniciarEscucha = () => {
    SpeechRecognition.startListening({ 
      language: 'es-ES' 
    });
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h3>Control por Voz</h3>
      <p>Micro: <strong>{listening ? 'ON' : 'OFF'}</strong></p>
      
      <button onClick={iniciarEscucha}>Iniciar</button>
      <button onClick={SpeechRecognition.stopListening}>Detener</button>

      <div style={{ margin: '20px' }}>
        <p>Última acción: <strong>{message}</strong></p>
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