'use client';

import { useState, useEffect } from 'react';

export default function PushNotificationManager() {
  const [supported, setSupported] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if ('Notification' in window) {
      setSupported(true);
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      
      if (result === 'granted') {
        new Notification('✅ Notifikasi Aktif!', {
          body: 'Anda akan menerima pengingat untuk catatan Anda.',
          icon: '/icon-192x192.png',
        });
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    }
  };

  const testNotification = () => {
    if (permission === 'granted') {
      new Notification('📝 Smart Note', {
        body: 'Ini adalah notifikasi test dari Smart Note App!',
        icon: '/icon-192x192.png',
        tag: 'smart-note-test',
      });
    }
  };

  if (!supported) {
    return null;
  }

  return (
    <div className="glass-card p-4 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold">🔔 Notifikasi</h3>
          <p className="text-sm text-gray-400">
            Status: {permission === 'granted' ? '✅ Aktif' : permission === 'denied' ? '❌ Ditolak' : '⏳ Belum diatur'}
          </p>
        </div>
        <div className="flex gap-2">
          {permission !== 'granted' && permission !== 'denied' && (
            <button
              onClick={requestPermission}
              className="px-4 py-2 bg-teal-500/20 text-teal-400 rounded-lg 
                       hover:bg-teal-500/30 transition-all text-sm"
            >
              Aktifkan
            </button>
          )}
          {permission === 'granted' && (
            <button
              onClick={testNotification}
              className="px-4 py-2 bg-teal-500/20 text-teal-400 rounded-lg 
                       hover:bg-teal-500/30 transition-all text-sm"
            >
              Test
            </button>
          )}
        </div>
      </div>
    </div>
  );
}