'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { site } from '@/lib/site-data'

export function WhatsAppFab() {
  return (
    <motion.a
      href={site.whatsappHref}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
      className="glass group fixed right-5 bottom-5 z-40 flex items-center gap-3 rounded-full py-3 pr-5 pl-3 transition-all duration-400 hover:border-primary/60 sm:right-8 sm:bottom-8"
    >
      <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <MessageCircle className="size-4" aria-hidden />
      </span>
      <span className="font-sans text-sm">
        Chat on WhatsApp
        <span className="sr-only"> — opens in a new tab</span>
      </span>
    </motion.a>
  )
}
