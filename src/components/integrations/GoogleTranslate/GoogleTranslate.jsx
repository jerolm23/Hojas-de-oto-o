"use client";

import { useEffect } from 'react';

const GoogleTranslate = () => {
  useEffect(() => {
    // Agregar el script de Google Translate
    const addScript = () => {
      const script = document.createElement('script');
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    };

    // Inicializar el widget
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'es', // Idioma original de tu página
          includedLanguages: 'en,es,fr,pt,de', // Idiomas disponibles
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        'google_translate_element'
      );
    };

    addScript();
  }, []);

  return (
    <div 
      id="google_translate_element" 
      className="google-translate-container"
    />
  );
};

export default GoogleTranslate;