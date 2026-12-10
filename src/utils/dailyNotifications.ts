import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { PassageCategory } from '../data/passages';
import { getDailyPassageByCategory } from './datePassage';

export type NotificationTopic = 'contradictorio' | 'erroneo' | 'alternado';

export interface DailyNotificationSettings {
  enabled: boolean;
  hour: number;
  minute: number;
  topic: NotificationTopic;
}

const STORAGE_KEY = 'codice_critico_notifications_v1';
const CHANNEL_ID = 'codice-critico-diario';

export const DEFAULT_NOTIFICATION_SETTINGS: DailyNotificationSettings = {
  enabled: false,
  hour: 8,
  minute: 0,
  topic: 'contradictorio',
};

export function loadNotificationSettings(): DailyNotificationSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_NOTIFICATION_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<DailyNotificationSettings>;
    return {
      enabled: Boolean(parsed.enabled),
      hour: typeof parsed.hour === 'number' ? parsed.hour : 8,
      minute: typeof parsed.minute === 'number' ? parsed.minute : 0,
      topic:
        parsed.topic === 'contradictorio' ||
        parsed.topic === 'erroneo' ||
        parsed.topic === 'alternado'
          ? parsed.topic
          : 'contradictorio',
    };
  } catch {
    return DEFAULT_NOTIFICATION_SETTINGS;
  }
}

export function saveNotificationSettings(settings: DailyNotificationSettings): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
}

function getCategoryForOffset(
  dayOffset: number,
  topic: NotificationTopic
): PassageCategory {
  if (topic === 'erroneo') return 'erroneo';
  if (topic === 'contradictorio') return 'contradictorio';
  return dayOffset % 2 === 0 ? 'contradictorio' : 'erroneo';
}

export async function configureDailyNotifications(
  settings: DailyNotificationSettings
): Promise<{ ok: boolean; message: string }> {
  saveNotificationSettings(settings);

  if (!settings.enabled) {
    if (Capacitor.isNativePlatform()) {
      try {
        const pending = await LocalNotifications.getPending();
        if (pending.notifications.length > 0) {
          await LocalNotifications.cancel({ notifications: pending.notifications });
        }
      } catch {
        // ignore cancel error
      }
    }
    return { ok: true, message: 'Notificaciones diarias desactivadas.' };
  }

  if (Capacitor.isNativePlatform()) {
    try {
      const perm = await LocalNotifications.requestPermissions();
      if (perm.display !== 'granted') {
        return {
          ok: false,
          message:
            'Permiso denegado. Activa las notificaciones de Códice Crítico en los ajustes de Android.',
        };
      }

      await LocalNotifications.createChannel({
        id: CHANNEL_ID,
        name: 'Cita bíblica diaria',
        description: 'Aviso diario con la contradicción o error bíblico del día.',
        importance: 4,
        visibility: 1,
      });

      const pending = await LocalNotifications.getPending();
      if (pending.notifications.length > 0) {
        await LocalNotifications.cancel({ notifications: pending.notifications });
      }

      const now = new Date();
      const notifications = [];

      for (let i = 0; i < 14; i++) {
        const target = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate() + i,
          settings.hour,
          settings.minute,
          0
        );
        if (target.getTime() <= Date.now()) {
          continue;
        }

        const cat = getCategoryForOffset(i, settings.topic);
        const passage = getDailyPassageByCategory(i, cat);
        const kindLabel =
          cat === 'erroneo' ? 'Error bíblico del día' : 'Contradicción del día';

        notifications.push({
          id: 1000 + i,
          title: `${kindLabel} · ${passage.reference}`,
          body: `${passage.title} — ${passage.dailyMessage ?? passage.criticalSummary}`,
          largeBody: `${passage.title}\n\n${passage.dailyMessage ?? passage.criticalSummary}`,
          summaryText: kindLabel,
          channelId: CHANNEL_ID,
          autoCancel: true,
          extra: { passageId: passage.id },
          schedule: {
            at: target,
            allowWhileIdle: true,
          },
        });
      }

      if (notifications.length > 0) {
        await LocalNotifications.schedule({ notifications });
      }

      const hh = String(settings.hour).padStart(2, '0');
      const mm = String(settings.minute).padStart(2, '0');
      return {
        ok: true,
        message: `Programadas para cada día a las ${hh}:${mm}.`,
      };
    } catch {
      return {
        ok: false,
        message: 'No se pudo programar la notificación en este dispositivo.',
      };
    }
  }

  // Browser / PWA fallback feedback
  if (typeof Notification !== 'undefined') {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const hh = String(settings.hour).padStart(2, '0');
      const mm = String(settings.minute).padStart(2, '0');
      return {
        ok: true,
        message: `Preferencia guardada (${hh}:${mm}). Para avisos automáticos con la app cerrada, usa el APK en Android.`,
      };
    }
  }

  return {
    ok: true,
    message:
      'Preferencia guardada. Las alertas programadas en segundo plano funcionan al abrirlo desde el APK Android.',
  };
}

export async function sendTestNotificationNow(
  topic: NotificationTopic
): Promise<{ ok: boolean; message: string }> {
  const cat = getCategoryForOffset(0, topic);
  const passage = getDailyPassageByCategory(0, cat);
  const kindLabel =
    cat === 'erroneo' ? 'Error bíblico del día' : 'Contradicción del día';

  if (Capacitor.isNativePlatform()) {
    try {
      const perm = await LocalNotifications.requestPermissions();
      if (perm.display !== 'granted') {
        return {
          ok: false,
          message: 'Permite las notificaciones en Android para ver la prueba.',
        };
      }

      await LocalNotifications.createChannel({
        id: CHANNEL_ID,
        name: 'Cita bíblica diaria',
        description: 'Aviso diario con la contradicción o error bíblico del día.',
        importance: 4,
        visibility: 1,
      });

      await LocalNotifications.schedule({
        notifications: [
          {
            id: 9999,
            title: `${kindLabel} · ${passage.reference}`,
            body: `${passage.title} — ${passage.dailyMessage ?? passage.criticalSummary}`,
            largeBody: `${passage.title}\n\n${passage.dailyMessage ?? passage.criticalSummary}`,
            summaryText: kindLabel,
            channelId: CHANNEL_ID,
            autoCancel: true,
            extra: { passageId: passage.id },
            schedule: { at: new Date(Date.now() + 2000), allowWhileIdle: true },
          },
        ],
      });

      return { ok: true, message: 'Notificación de prueba enviada (aparecerá en 2 segundos).' };
    } catch {
      return { ok: false, message: 'No se pudo enviar la notificación de prueba.' };
    }
  }

  if (typeof Notification !== 'undefined') {
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      new Notification(`${kindLabel} · ${passage.reference}`, {
        body: passage.dailyMessage ?? passage.criticalSummary,
        icon: '/pwa-192x192.png',
      });
      return { ok: true, message: 'Notificación de prueba mostrada en el navegador.' };
    }
  }

  return {
    ok: false,
    message: 'Prueba disponible en el APK Android o permitiendo notificaciones en el navegador.',
  };
}

export async function listenNotificationTap(
  onSelectPassage: (passageId: string) => void
): Promise<() => void> {
  if (!Capacitor.isNativePlatform()) {
    return () => {};
  }

  try {
    const handle = await LocalNotifications.addListener(
      'localNotificationActionPerformed',
      (event) => {
        const passageId = event.notification?.extra?.passageId;
        if (typeof passageId === 'string' && passageId.length > 0) {
          onSelectPassage(passageId);
        }
      }
    );
    return () => {
      void handle.remove();
    };
  } catch {
    return () => {};
  }
}
