import React, { useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled || Capacitor.isNativePlatform()) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1E3A8A] hover:bg-[#172554] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Instalar app</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1A1918] text-stone-700 dark:text-stone-200 hover:border-stone-500 dark:hover:border-stone-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{isIOS ? 'Instalar en iOS' : 'App Android'}</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="android-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-lg rounded-md border border-stone-200 dark:border-stone-800 bg-[#F9F8F6] dark:bg-[#1A1918] p-6 shadow-xl text-stone-900 dark:text-stone-100">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-1">
                  {isIOS ? 'Instalación en iPhone / iPad' : 'Android y Google Play Store'}
                </p>
                <h3
                  id="android-guide-title"
                  className="font-serif text-2xl font-semibold"
                >
                  {isIOS
                    ? 'Añadir Códice Crítico a tu pantalla'
                    : 'Cómo instalar o empaquetar para Play Store'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Cerrar ventana"
                className="p-1.5 rounded-md text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-sm text-stone-700 dark:text-stone-300 list-decimal pl-5 leading-relaxed">
                <li>
                  Pulsa el botón <strong>Compartir</strong> en la barra inferior o superior de Safari.
                </li>
                <li>
                  Desliza hacia abajo y selecciona <strong>Añadir a la pantalla de inicio</strong>.
                </li>
                <li>
                  Confirma tocando <strong>Añadir</strong> para usar la aplicación sin conexión.
                </li>
              </ol>
            ) : (
              <div className="space-y-4 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                <p>
                  Esta aplicación ya cumple con los estándares PWA (manifiesto, iconos Android de 192/512 px y caché sin conexión).
                </p>
                <div className="border-t border-stone-200 dark:border-stone-800 pt-3 space-y-2">
                  <p className="font-semibold text-stone-900 dark:text-stone-100">
                    1. Instalación directa en Android ahora mismo
                  </p>
                  <p>
                    Abre la URL pública de la app en Chrome para Android, toca el menú <strong>⋮</strong> y selecciona <strong>Instalar aplicación</strong>.
                  </p>
                </div>
                <div className="border-t border-stone-200 dark:border-stone-800 pt-3 space-y-2">
                  <p className="font-semibold text-stone-900 dark:text-stone-100">
                    2. Generar paquete .aab para Google Play Store
                  </p>
                  <p>
                    Usa <strong>PWABuilder</strong> o <strong>Bubblewrap CLI</strong> con tu dominio público para generar el archivo <code>.aab</code> firmado (Trusted Web Activity), o empaqueta la carpeta compilada <code>dist/</code> con <strong>Capacitor</strong> en Android Studio. Consulta el archivo <code>GUIA_PLAY_STORE.md</code> del proyecto para ver los comandos exactos.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="px-4 py-2 text-sm font-medium rounded-md bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 hover:opacity-90 transition-opacity cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
