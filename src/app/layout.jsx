import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "Hojas de Otoño",
  description: "Fundación Hojas de Otoño",
  icons: { icon: "/favicon.ico", shortcut: "/favicon.ico", apple: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-white`}>
        <div id="google_translate_element" style={{ display: "none" }} />
        {children}

        <Script
          src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
        <Script id="google-translate-init" strategy="afterInteractive">
          {`
            function googleTranslateElementInit() {
              new google.translate.TranslateElement(
                {
                  pageLanguage: 'es',
                  includedLanguages: 'en,es',
                  autoDisplay: false,
                },
                'google_translate_element'
              );

              // Esperar a que Google inyecte el select y aplicar idioma guardado
              var attempts = 0;
              var interval = setInterval(function() {
                var select = document.querySelector('.goog-te-combo');
                var savedLang = localStorage.getItem('selectedLang');
                attempts++;

                if (select && savedLang && savedLang !== 'es') {
                  select.value = savedLang;
                  select.dispatchEvent(new Event('change', { bubbles: true }));
                  clearInterval(interval);
                } else if (select || attempts > 20) {
                  clearInterval(interval);
                }
              }, 300);
            }
          `}
        </Script>
      </body>
    </html>
  );
}