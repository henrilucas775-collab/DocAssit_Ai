import React from 'react';

function ErrorBanner({ message, onClose }) {
  if (!message) return null;

  return (
    <div
      className="error-banner"
      style={{
        marginBottom: '12px',
        padding: '10px 14px',
        borderRadius: '8px',
        background: 'rgba(220, 38, 38, 0.15)',
        border: '1px solid rgba(248, 113, 113, 0.6)',
        color: '#fecaca',
        fontSize: '0.8rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            marginLeft: '12px',
            background: 'transparent',
            border: 'none',
            color: '#fecaca',
            cursor: 'pointer',
            fontSize: '0.8rem',
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default ErrorBanner;


