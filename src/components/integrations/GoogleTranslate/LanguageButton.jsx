"use client";

import { useState, useEffect } from "react";
import { Globe, ChevronDown } from "lucide-react";

const LanguageButton = ({ scrolled = false, transparent = false }) => {
  const [currentLang, setCurrentLang] = useState("es");
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "en", name: "English", flag: "🇺🇸" },
  ];

  // Al montar, leer el idioma guardado
  useEffect(() => {
    const saved = localStorage.getItem("selectedLang");
    if (saved) setCurrentLang(saved);
  }, []);

  const applyLanguage = (langCode) => {
    const select = document.querySelector(".goog-te-combo");
    if (select) {
      select.value = langCode;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      return true;
    }
    return false;
  };

  const changeLanguage = (langCode) => {
    setIsOpen(false);
    localStorage.setItem("selectedLang", langCode);
    setCurrentLang(langCode);

    // Intentar aplicar inmediatamente; si el select aún no existe, reintentar
    if (!applyLanguage(langCode)) {
      var attempts = 0;
      var interval = setInterval(function () {
        attempts++;
        if (applyLanguage(langCode) || attempts > 15) {
          clearInterval(interval);
        }
      }, 300);
    }
  };

  const currentLanguage = languages.find((l) => l.code === currentLang) || languages[0];

  const buttonStyle =
    transparent && !scrolled
      ? "bg-white/20 hover:bg-white/30 text-white border-white/40"
      : "bg-[#8AEAE5]/20 hover:bg-[#8AEAE5] text-white border-[#8AEAE5]";

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium
          transition-all duration-200 border-2 cursor-pointer hover:shadow-lg backdrop-blur-sm
          ${buttonStyle}`}
        aria-label="Cambiar idioma"
      >
        <Globe className="w-4 h-4" />
        <span className="text-base">{currentLanguage.flag}</span>
        <span className="hidden sm:inline">{currentLang.toUpperCase()}</span>
        <ChevronDown
          className={`w-3 h-3 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} aria-hidden="true" />
          <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-2xl border-2 border-[#8AEAE5] overflow-hidden z-50">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => changeLanguage(lang.code)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-150
                  ${currentLang === lang.code
                    ? "bg-[#8AEAE5] text-[#537473]"
                    : "text-gray-700 hover:bg-[#8AEAE5]/20"
                  }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <span className="font-medium">{lang.name}</span>
                {currentLang === lang.code && (
                  <span className="ml-auto text-[#537473] font-bold">✓</span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageButton;