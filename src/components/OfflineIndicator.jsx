import { useEffect, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

function OfflineIndicator({ t }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div
      className={`offline-indicator ${isOnline ? 'is-online' : 'is-offline'}`}
      role="status"
    >
      {isOnline ? <Wifi size={14} aria-hidden="true" /> : <WifiOff size={14} aria-hidden="true" />}
      <span>{isOnline ? t('online') : t('offline')}</span>
    </div>
  );
}

export default OfflineIndicator;