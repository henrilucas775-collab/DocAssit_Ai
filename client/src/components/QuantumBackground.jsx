import { useEffect, useRef } from 'react';

const QuantumBackground = () => {
  const fieldRef = useRef(null);

  useEffect(() => {
    const quantumField = fieldRef.current;
    if (!quantumField) return;

    // Create quantum particles
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'quantum-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      
      const trail = document.createElement('div');
      trail.className = 'particle-trail';
      trail.style.left = Math.random() * 100 + '%';
      trail.style.top = Math.random() * 100 + '%';
      
      const animate = () => {
        const duration = 4000 + Math.random() * 6000; // Ralenti : de 4s à 10s
        particle.style.transition = `all ${duration}ms linear`;
        trail.style.transition = `all ${duration}ms linear`;
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        trail.style.left = Math.random() * 100 + '%';
        trail.style.top = Math.random() * 100 + '%';
        
        setTimeout(animate, duration);
      };
      
      animate();
      quantumField.appendChild(particle);
      quantumField.appendChild(trail);
    }

    // Create circuit lines
    for (let i = 0; i < 15; i++) {
      const line = document.createElement('div');
      line.className = 'circuit-line';
      line.style.top = Math.random() * 100 + '%';
      line.style.left = '0';
      line.style.animationDelay = Math.random() * 6 + 's'; // Ralenti
      quantumField.appendChild(line);
    }

    // Create energy waves
    const wave1 = document.createElement('div');
    wave1.className = 'energy-wave';
    wave1.style.top = '20%';
    wave1.style.left = '30%';
    quantumField.appendChild(wave1);

    const wave2 = document.createElement('div');
    wave2.className = 'energy-wave';
    wave2.style.bottom = '15%';
    wave2.style.right = '25%';
    wave2.style.animationDelay = '4s'; // Ralenti
    quantumField.appendChild(wave2);

    return () => {
      // Cleanup on unmount
      if (quantumField) {
        const particles = quantumField.querySelectorAll('.quantum-particle, .particle-trail, .circuit-line, .energy-wave');
        particles.forEach(el => el.remove());
      }
    };
  }, []);

  return (
    <div className="quantum-field" ref={fieldRef}></div>
  );
};

export default QuantumBackground;

