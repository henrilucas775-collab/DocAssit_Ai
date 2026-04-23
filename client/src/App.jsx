import React, { useState } from 'react';
import { Send, Upload, FileText, Trash2, Loader2, ShieldCheck, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import QuantumBackground from './components/QuantumBackground';
import QuantumLogo from './components/QuantumLogo';
import HomePage from './components/HomePage';
import ErrorBanner from './components/ErrorBanner';
import { useChatRAG } from './hooks/useChatRAG';

function App() {
  const [activeSource, setActiveSource] = useState(null);
  const {
    showHomePage,
    messages,
    input,
    files,
    isUploading,
    isThinking,
    error,
    setError,
    fileInputRef,
    scrollRef,
    setInput,
    handleFileUpload,
    handleSend,
    resetProject,
    deleteFile,
    goBackHome,
    handleStart,
    showSources,
    setShowSources,
  } = useChatRAG();

  if (showHomePage) {
    return (
      <div className="app-container">
        <QuantumBackground />
        <HomePage onStart={handleStart} />
      </div>
    );
  }

  return (
    <div className="app-container">
      <QuantumBackground />

      {/* Sidebar */}
      <aside className="sidebar" style={{ position: 'relative' }}>
        <div className="corner-frame corner-tl" style={{ top: '24px', left: '24px' }}></div>
        <div className="corner-frame corner-tr" style={{ top: '24px', right: '24px' }}></div>
        <div className="corner-frame corner-bl" style={{ bottom: '24px', left: '24px' }}></div>
        <div className="corner-frame corner-br" style={{ bottom: '24px', right: '24px' }}></div>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px', marginBottom: '20px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <QuantumLogo size={50} />
            <h2 className="quantum-title" style={{ fontSize: '1.8rem', fontWeight: 800, margin: 0 }}>DocAssist</h2>
          </div>
        </div>

        <button
          onClick={goBackHome}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 12px',
            background: 'rgba(138, 43, 226, 0.25)',
            border: '1px solid rgba(138, 43, 226, 0.5)',
            borderRadius: '999px',
            color: 'var(--text-main)',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '5px',
            cursor: 'pointer',
            transition: '0.3s',
            boxShadow: '0 0 20px rgba(138, 43, 226, 0.5)',
            transform: 'rotate(360deg)',
            position: 'static'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(138, 43, 226, 0.25)';
            e.target.style.boxShadow = '0 0 20px rgba(138, 43, 226, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(138, 43, 226, 0.25)';
            e.target.style.boxShadow = '0 0 20px rgba(138, 43, 226, 0.5)';
          }}
        >
          <Home size={14} />
          <span>Accueil</span>
        </button>

        <div className="glass-panel" style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
          <ErrorBanner message={error} onClose={() => setError && setError(null)} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 600 }}>
              Documents {files.length > 0 && `(${files.length})`}
            </h3>
            <button 
              onClick={() => fileInputRef.current.click()} 
              style={{ 
                background: 'transparent', 
                border: '1px solid var(--glass-border)', 
                color: 'var(--primary)',
                padding: '8px',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.boxShadow = '0 0 15px rgba(138, 43, 226, 0.5)';
                e.target.style.borderColor = 'var(--primary)';
              }}
              onMouseLeave={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.borderColor = 'var(--glass-border)';
              }}
            >
              <Upload size={18} />
            </button>
          </div>

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
            {isUploading
              ? 'Indexation en cours...'
              : files.length > 0
              ? 'Indexation terminée'
              : 'Aucun document indexé'}
          </div>

          <input
            type="file"
            multiple
            hidden
            ref={fileInputRef}
            onChange={handleFileUpload}
          />

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {isUploading && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', color: 'var(--text-muted)', background: 'rgba(138, 43, 226, 0.1)', border: '1px solid rgba(138, 43, 226, 0.3)', borderRadius: '8px' }}>
                <Loader2 size={16} className="animate-spin" color="var(--primary-light)" />
                <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>Indexation quantique...</span>
              </div>
            )}
            {files.map((f, i) => {
              const isObject = typeof f === 'object' && f !== null;
              const name = isObject ? f.name : f;
              const sizeLabel =
                isObject && typeof f.size === 'number'
                  ? `${(f.size / 1024).toFixed(1)} Ko`
                  : null;
              const typeLabel = isObject && f.type ? f.type : null;

              return (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                key={i}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  padding: '12px', 
                  background: 'rgba(138, 43, 226, 0.1)', 
                  border: '1px solid rgba(138, 43, 226, 0.3)',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease'
                }}
                whileHover={{ 
                  background: 'rgba(138, 43, 226, 0.2)',
                  borderColor: 'var(--primary)',
                  boxShadow: '0 0 15px rgba(138, 43, 226, 0.3)'
                }}
              >
                <FileText size={16} color="var(--primary-light)" />
                <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1 }}>
                  <span style={{ fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--text-main)' }}>
                    {name}
                  </span>
                  {(sizeLabel || typeLabel) && (
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {sizeLabel}
                      {sizeLabel && typeLabel ? ' · ' : ''}
                      {typeLabel}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => deleteFile(name)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                  }}
                  title="Supprimer ce document de l'index"
                >
                  ✕
                </button>
              </motion.div>
            );
            })}
            {files.length === 0 && !isUploading && (
              <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', opacity: 0.7 }}>
                Aucun document téléchargé
              </div>
            )}
          </div>

          <button
            onClick={resetProject}
            style={{ 
              marginTop: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              gap: '8px', 
              padding: '12px', 
              background: 'rgba(138, 43, 226, 0.1)', 
              color: 'var(--text-bright)', 
              border: '1px solid rgba(138, 43, 226, 0.4)', 
              borderRadius: '8px', 
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontWeight: 600
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(138, 43, 226, 0.2)';
              e.target.style.boxShadow = '0 0 15px rgba(138, 43, 226, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(138, 43, 226, 0.1)';
              e.target.style.boxShadow = 'none';
            }}
          >
            <Trash2 size={14} /> Réinitialiser
          </button>
        </div>

        <div className="glass-panel" style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '12px', border: '2px solid var(--glass-border)' }}>
          <ShieldCheck size={20} color="var(--primary-light)" />
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
            <strong style={{ color: 'var(--text-bright)', textTransform: 'uppercase', letterSpacing: '1px' }}>Confidentialité RAG</strong><br />
            <span style={{ opacity: 0.8 }}>Données locales uniquement</span>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '12px', marginTop: '12px', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>Afficher les sources</span>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={showSources}
              onChange={(e) => setShowSources(e.target.checked)}
              style={{ cursor: 'pointer' }}
            />
          </label>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="chat-area">
        {/* Corner Frames for Chat Area */}
        <div className="corner-frame corner-tl" style={{ top: '24px', left: '24px' }}></div>
        <div className="corner-frame corner-tr" style={{ top: '24px', right: '24px' }}></div>
        <div className="corner-frame corner-bl" style={{ bottom: '24px', left: '24px' }}></div>
        <div className="corner-frame corner-br" style={{ bottom: '24px', right: '24px' }}></div>
        
        <div className="messages-container" ref={scrollRef}>
          {messages.length === 0 && (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.6 }}>
              <QuantumLogo size={80} />
              <h1 className="quantum-title" style={{ fontSize: '2.5rem', marginBottom: '12px', marginTop: '30px' }}>DocAssist</h1>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>Posez une question sur vos documents importés</p>
            </div>
          )}

          <AnimatePresence>
            {messages.map((m, i) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={i}
                className={`message ${m.role}`}
                style={{ position: 'relative' }}
              >
                {m.role === 'assistant' && (
                  <div style={{ position: 'absolute', left: '-30px', top: '50%', transform: 'translateY(-50%)' }}>
                    <QuantumLogo size={40} />
                  </div>
                )}
                <div style={{ whiteSpace: 'pre-wrap', color: m.role === 'user' ? 'white' : 'var(--text-main)', lineHeight: '1.7' }}>{m.content}</div>
                {showSources && m.sources && m.sources.length > 0 && (
                  <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid rgba(138, 43, 226, 0.3)' }}>
                    <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px', letterSpacing: '1px', fontWeight: 600 }}>Sources:</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {[...new Set(m.sources)].map((s, si) => (
                        <span
                          key={si}
                          className="source-tag"
                          style={{ cursor: 'pointer' }}
                          onClick={() => {
                            const snippets = m.sourceContexts?.[s] || [];
                            if (snippets.length === 0) {
                              setActiveSource(null);
                            } else {
                              setActiveSource((prev) =>
                                prev && prev.index === i && prev.fileName === s
                                  ? null
                                  : { index: i, fileName: s }
                              );
                            }
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    {activeSource && activeSource.index === i && (
                      <div style={{ marginTop: '10px', padding: '10px', borderRadius: '6px', background: 'rgba(138, 43, 226, 0.08)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        <div style={{ fontWeight: 600, marginBottom: '6px', color: 'var(--text-bright)' }}>
                          Détails de la source : {activeSource.fileName}
                        </div>
                        <div style={{ whiteSpace: 'pre-wrap' }}>
                          {(m.sourceContexts?.[activeSource.fileName] || []).join('\n\n')}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {isThinking && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="message assistant"
              style={{ position: 'relative' }}
            >
              <div style={{ position: 'absolute', left: '-30px', top: '50%', transform: 'translateY(-50%)' }}>
                <QuantumLogo size={40} />
              </div>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center', color: 'var(--text-main)' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Traitement quantique</span>
                <div style={{ display: 'flex', gap: '4px', marginLeft: '10px' }}>
                  <motion.span 
                    animate={{ opacity: [0, 1, 0] }} 
                    transition={{ repeat: Infinity, duration: 1 }}
                    style={{ color: 'var(--primary-light)' }}
                  >.</motion.span>
                  <motion.span 
                    animate={{ opacity: [0, 1, 0] }} 
                    transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                    style={{ color: 'var(--primary-light)' }}
                  >.</motion.span>
                  <motion.span 
                    animate={{ opacity: [0, 1, 0] }} 
                    transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                    style={{ color: 'var(--primary-light)' }}
                  >.</motion.span>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="input-container">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Posez votre question ici..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button
              className="primary"
              onClick={handleSend}
              disabled={!input.trim() || isThinking || files.length === 0}
            >
              <Send size={18} />
            </button>
          </div>
          <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.7rem', color: 'var(--text-muted)', opacity: 0.8, letterSpacing: '0.5px' }}>
            L'assistant répond exclusivement sur la base des documents fournis
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
