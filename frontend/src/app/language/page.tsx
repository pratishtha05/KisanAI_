"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const languages = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ" },
];

const languageWords = ["Language", "भाषा", "ਭਾਸ਼ਾ"];

export default function LanguageSelection() {
  const router = useRouter();
  const { setLanguage } = useLanguage();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % languageWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const selectLanguage = (lang: string) => {
    setLanguage(lang);
    router.push("/auth/mobile");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl md:text-3xl font-bold mb-10 text-center flex flex-row items-center justify-center gap-2">
          <span>🗣️ Choose your</span>
          <div className="h-10 overflow-hidden relative w-32 md:w-36 flex items-center text-green-600">
            <AnimatePresence>
              <motion.span
                key={wordIndex}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute left-0 font-extrabold text-2xl md:text-3xl"
              >
                {languageWords[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {languages.map((lang) => (
            <Card
              key={lang.code}
              className="p-6 cursor-pointer hover:border-green-500 hover:shadow-md transition-all text-center flex flex-col items-center justify-center group border border-gray-200 bg-white"
              onClick={() => selectLanguage(lang.code)}
            >
              <span className="text-2xl font-bold text-gray-900 group-hover:text-green-700 transition-colors block">
                {lang.nativeName}
              </span>
              {lang.code !== "en" && (
                <span className="text-gray-500 text-sm mt-1 font-medium block">
                  {lang.name}
                </span>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
