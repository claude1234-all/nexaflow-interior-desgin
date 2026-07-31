'use client'

import { motion } from 'framer-motion'
import { Bot, SendHorizonal, Sparkles } from 'lucide-react'
import { useState } from 'react'

export function ChatbotWidget() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I can answer questions about NexaFlow Interior Designs, services, pricing and how to book a consultation.',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim()) return
    const nextMessages = [...messages, { role: 'user', content: input.trim() }]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input.trim() }),
      })
      const data = await response.json()
      setMessages([...nextMessages, { role: 'assistant', content: data.reply }])
    } catch {
      setMessages([...nextMessages, { role: 'assistant', content: 'The assistant is temporarily unavailable. Please contact us on WhatsApp for immediate help.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glass rounded-[28px] border border-border/70 p-5">
      <div className="flex items-center gap-2 text-primary">
        <Bot className="size-4" />
        <p className="text-sm uppercase tracking-[0.26em]">AI concierge</p>
      </div>
      <h2 className="mt-3 font-serif text-2xl">Chat with NexaFlow</h2>
      <div className="mt-5 flex h-80 flex-col gap-3 overflow-y-auto rounded-3xl border border-border/60 bg-background/70 p-3">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-6 ${message.role === 'assistant' ? 'bg-primary/10 text-foreground' : 'ml-auto bg-card text-foreground'}`}>
            {message.content}
          </div>
        ))}
        {loading && <div className="max-w-[90%] rounded-2xl bg-primary/10 px-3 py-2 text-sm text-foreground">Thinking...</div>}
      </div>
      <div className="mt-4 flex items-center gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') sendMessage()
          }}
          placeholder="Ask about services, pricing or bookings"
          className="flex-1 rounded-full border border-border/70 bg-background/70 px-3 py-2.5 text-sm text-foreground outline-none"
        />
        <button
          type="button"
          onClick={sendMessage}
          className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground"
        >
          <SendHorizonal className="size-4" />
        </button>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
        <Sparkles className="size-3.5 text-primary" />
        Basic concierge for inquiries, pricing and general information.
      </div>
    </div>
  )
}
