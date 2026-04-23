import { useState, useRef, useEffect } from 'react';
import { askQuestion, resetProjectApi, uploadFiles, deleteFileFromIndex } from '../api';

export function useChatRAG() {
  const [showHomePage, setShowHomePage] = useState(true);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [files, setFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState(null);
  const [showSources, setShowSources] = useState(true);

  const fileInputRef = useRef(null);
  const scrollRef = useRef(null);

  // Restauration de la session depuis localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('docassist_session');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.messages)) {
          setMessages(parsed.messages);
        }
        if (Array.isArray(parsed.files)) {
          setFiles(parsed.files);
        }
        if (typeof parsed.showHomePage === 'boolean') {
          setShowHomePage(parsed.showHomePage);
        }
        if (typeof parsed.showSources === 'boolean') {
          setShowSources(parsed.showSources);
        }
      }
    } catch (e) {
      console.warn('Impossible de restaurer la session DocAssist :', e.message);
    }
  }, []);

  // Sauvegarde de la session
  useEffect(() => {
    try {
      const payload = JSON.stringify({
        messages,
        files,
        showHomePage,
        showSources,
      });
      window.localStorage.setItem('docassist_session', payload);
    } catch (e) {
      console.warn('Impossible de sauvegarder la session DocAssist :', e.message);
    }
  }, [messages, files, showHomePage, showSources]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleFileUpload = async (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length === 0) return;

    setIsUploading(true);
    setError(null);

    try {
      await uploadFiles(selectedFiles);
      setFiles((prev) => [
        ...prev,
        ...selectedFiles.map((f) => ({
          name: f.name,
          size: f.size,
          type: f.type,
        })),
      ]);
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.error || "Erreur lors de l'envoi";
      setError(errMsg);
      alert(errMsg);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isThinking) return;

    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsThinking(true);
    setError(null);

    try {
      const resp = await askQuestion(userMessage.content);
      const contexts = Array.isArray(resp.contexts) ? resp.contexts : [];
      const sourceContexts = contexts.reduce((acc, c) => {
        if (!c || !c.fileName) return acc;
        if (!acc[c.fileName]) acc[c.fileName] = [];
        acc[c.fileName].push(c.text);
        return acc;
      }, {});
      const assistantMessage = {
        role: 'assistant',
        content: resp.answer,
        sources: resp.sources,
        sourceContexts,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.error || "Désolé, une erreur est survenue.";
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: errMsg,
        },
      ]);
      setError(errMsg);
    } finally {
      setIsThinking(false);
    }
  };

  const resetProject = async () => {
    if (!confirm('Voulez-vous réinitialiser tous les documents ?')) return;
    try {
      await resetProjectApi();
      setFiles([]);
      setMessages([]);
      setError(null);
    } catch (err) {
      console.error(err);
      const errMsg = "Erreur lors de la réinitialisation";
      setError(errMsg);
    }
  };

  const deleteFile = async (fileName) => {
    if (!fileName) return;
    if (!confirm(`Supprimer "${fileName}" de l'index ?`)) return;
    try {
      await deleteFileFromIndex(fileName);
      setFiles((prev) =>
        prev.filter((f) => {
          const name = typeof f === 'object' && f !== null ? f.name : f;
          return name !== fileName;
        })
      );
    } catch (err) {
      console.error(err);
      const errMsg = "Erreur lors de la suppression du document";
      setError(errMsg);
    }
  };

  const goBackHome = () => {
    setShowHomePage(true);
  };

  const handleStart = () => {
    setShowHomePage(false);
  };

  return {
    // state
    showHomePage,
    messages,
    input,
    files,
    isUploading,
    isThinking,
    error,
    fileInputRef,
    scrollRef,
    // actions
    setInput,
    setError,
    handleFileUpload,
    handleSend,
    resetProject,
    deleteFile,
    goBackHome,
    handleStart,
    showSources,
    setShowSources,
  };
}


