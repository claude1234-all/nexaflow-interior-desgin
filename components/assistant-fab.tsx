'use client'

import { motion } from 'framer-motion'
import { Bot, MessageCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { site } from '@/lib/site-data'

export function AssistantFab() {
  const router = useRouter()

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      <motion.a
        href={site.whatsappHref}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex size-11 items-center justify-center rounded-full border border-primary/30 bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="size-4" />
      </motion.a>

      <motion.button
        type="button"
        onClick={() => router.push('/admin')}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.06 }}
        className="flex size-11 items-center justify-center rounded-full border border-border/70 bg-card text-foreground shadow-lg shadow-black/20 transition hover:scale-105"
        aria-label="Open chatbot hub"
      >
        <Bot className="size-4" />
      </motion.button>
    </div>
  )
}
