import { createContext, useCallback, useContext, useRef, useState } from 'react';

const ToastContext = createContext(null);

/**
 * Provides a global toast() function that shows a bottom-center message pill for ~2.8s,
 * matching the original site's vanilla toast() helper.
 * @param {{children: React.ReactNode}} props
 * @returns {JSX.Element}
 */
export function ToastProvider({ children }) {
  const [message, setMessage] = useState('');
  const [show, setShow] = useState(false);
  const timerRef = useRef(null);

  const toast = useCallback((text) => {
    setMessage(text);
    setShow(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setShow(false), 2800);
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className={'toast' + (show ? ' show' : '')} role="status">{message}</div>
    </ToastContext.Provider>
  );
}

/**
 * Returns the toast(message) function for showing a transient status message.
 * @returns {(text: string) => void}
 */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}
