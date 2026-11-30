import { useState, useRef, useEffect } from 'react'
import { Globe, ChevronDown, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useLanguage } from '@/i18n/language.js'

const LANGUAGES = [
  { code: 'id', name: 'Bahasa Indonesia', abbr: 'ID' },
  { code: 'en', name: 'English', abbr: 'EN' },
  { code: 'zh', name: '中文', abbr: 'ZH' },
]

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  const activeLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0]

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="flex items-center gap-2 px-4 py-2 border border-white/20 rounded-full text-white/80 hover:bg-white/5 hover:text-white transition-colors text-[13px] font-semibold"
      >
        <Globe size={16} aria-hidden="true" />
        <span>{activeLang.abbr}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl p-2 z-50"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  setLanguage(lang.code)
                  setIsOpen(false)
                }}
                className="flex justify-between items-center w-full p-3 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <span className="text-slate-900 font-medium text-[14px]">{lang.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 text-[12px] font-semibold">{lang.abbr}</span>
                  {language === lang.code && (
                    <Check size={16} aria-hidden="true" className="text-yellow-600" />
                  )}
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}