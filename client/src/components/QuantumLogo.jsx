const QuantumLogo = ({ size = 60 }) => {
  return (
    <div className="quantum-logo" style={{ width: size, height: size }}>
      <div className="quantum-nucleus"></div>
      <div className="quantum-orbit quantum-orbit-1">
        <div className="quantum-electron"></div>
      </div>
      <div className="quantum-orbit quantum-orbit-2">
        <div className="quantum-electron"></div>
      </div>
    </div>
  );
};

export default QuantumLogo;

