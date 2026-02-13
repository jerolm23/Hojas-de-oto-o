"use client";

import { useEffect, useState, useCallback } from 'react';
import { Globe, ChevronDown } from 'lucide-react';

const LanguageButton = ({ scrolled = false, transparent = false }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentLang, setCurrentLang] = useState('ES');
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
  ];

  useEffect(() => {
    // Verificar si Google Translate ya está cargado
    if (window.google && window.google.translate) {
      setIsLoaded(true);
      return;
    }

    // Función de inicialización
    const initGoogleTranslate = () => {
      if (window.google && window.google.translate) {
        try {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: 'es',
              includedLanguages: 'en,es',
              layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
              autoDisplay: false
            },
            'google_translate_element'
          );
          setIsLoaded(true);
        } catch (error) {
          console.error('Error inicializando Google Translate:', error);
        }
      }
    };

    // Asignar función global
    window.googleTranslateElementInit = initGoogleTranslate;

    // Verificar si el script ya existe
    const existingScript = document.querySelector('script[src*="translate.google.com"]');
    
    if (!existingScript) {
      // Crear y agregar el script
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      script.onerror = () => console.error('Error cargando Google Translate');
      document.body.appendChild(script);
    } else {
      // Si el script existe, intentar inicializar
      initGoogleTranslate();
    }

    // Timeout de seguridad
    const timeout = setTimeout(() => {
      if (window.google && window.google.translate) {
        setIsLoaded(true);
      }
    }, 3000);

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  const changeLanguage = useCallback((langCode) => {
    try {
      // Método 1: Usar el select de Google Translate
      const selectElement = document.querySelector('.goog-te-combo');
      
      if (selectElement) {
        selectElement.value = langCode;
        selectElement.dispatchEvent(new Event('change', { bubbles: true }));
        setCurrentLang(langCode.toUpperCase());
        setIsOpen(false);
        return;
      }

      // Método 2: Buscar en el frame
      const frames = document.getElementsByTagName('iframe');
      for (let i = 0; i < frames.length; i++) {
        try {
          const frameDoc = frames[i].contentDocument || frames[i].contentWindow.document;
          if (frameDoc) {
            const langLinks = frameDoc.querySelectorAll('a.goog-te-menu2-item span.text');
            langLinks.forEach(link => {
              const text = link.textContent.toLowerCase();
              if ((langCode === 'en' && text.includes('english')) || 
                  (langCode === 'es' && text.includes('español'))) {
                link.click();
                setCurrentLang(langCode.toUpperCase());
              }
            });
          }
        } catch (e) {
          // Frame cross-origin, continuar
        }
      }
    } catch (error) {
      console.error('Error cambiando idioma:', error);
    }
    
    setIsOpen(false);
  }, []);

  const currentLanguage = languages.find(l => l.code === currentLang.toLowerCase()) || languages[0];

  // Estilos adaptativos según el estado del header
  const buttonStyle = transparent && !scrolled 
    ? 'bg-white/20 hover:bg-white/30 text-white border-white/40' 
    : 'bg-[#8AEAE5]/20 hover:bg-[#8AEAE5] text-white border-[#8AEAE5]';

  return (
    <div className="relative">
      {/* Contenedor para Google Translate - visible pero oculto */}
      <div 
        id="google_translate_element" 
        style={{ 
          position: 'absolute',
          left: '-9999px',
          top: '0',
          width: '1px',
          height: '1px',
          overflow: 'hidden'
        }} 
      />

      {/* Botón personalizado con colores adaptativos */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium
          transition-all duration-200 border-2
          ${isLoaded 
            ? `${buttonStyle} cursor-pointer hover:shadow-lg backdrop-blur-sm` 
            : 'bg-gray-100 text-gray-400 border-gray-200 cursor-wait'
          }
        `}
        aria-label="Cambiar idioma"
      >
        <Globe className="w-4 h-4" />
        <span className="text-base">{currentLanguage.flag}</span>
        <span className="hidden sm:inline">{currentLang}</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown de idiomas */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          
          <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-2xl border-2 border-[#8AEAE5] overflow-hidden z-50">
            <div className="py-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => changeLanguage(lang.code)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 text-left
                    transition-colors duration-150
                    ${currentLang.toLowerCase() === lang.code 
                      ? 'bg-[#8AEAE5] text-[#537473]' 
                      : 'text-gray-700 hover:bg-[#8AEAE5]/20'
                    }
                  `}
                >
                  <span className="text-xl">{lang.flag}</span>
                  <span className="font-medium">{lang.name}</span>
                  {currentLang.toLowerCase() === lang.code && (
                    <span className="ml-auto text-[#537473] font-bold">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageButton;