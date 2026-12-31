"use client"

import { useState } from "react"
import { AlertCircle, CheckCircle, Loader2, Mail, Send } from "lucide-react"
import { portfolioData } from "@/app/data"
import { Button } from "@/components/atoms/button"
import { Input, Textarea } from "@/components/atoms/input"
import { FormField } from "@/components/molecules/form-field"

// Optional: set NEXT_PUBLIC_FORMSPREE_ID in env to enable the in-page form submit.
// If unset, the form falls back to a mailto: handoff so it still works.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID

type Status = "idle" | "loading" | "success" | "error"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!FORMSPREE_ID) {
      // Mailto fallback: hand off to the visitor's email client instead of
      // claiming we sent anything. Clear our form once the handoff is triggered.
      const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
      window.location.href = `mailto:${portfolioData.email}?subject=${subject}&body=${body}`
      setForm({ name: "", email: "", message: "" })
      return
    }

    setStatus("loading")
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus("success")
        setForm({ name: "", email: "", message: "" })
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-border py-12 text-center" role="status">
        <CheckCircle className="w-10 h-10 text-emerald-600" />
        <p className="text-lg font-semibold">Message sent!</p>
        <p className="text-sm text-[var(--muted-foreground)]">
          Thanks for reaching out — I&apos;ll get back to you soon.
        </p>
        <Button variant="outline" className="mt-4" onClick={() => setStatus("idle")}>
          Send another
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField htmlFor="name" label="Name">
          <Input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
          />
        </FormField>
        <FormField htmlFor="email" label="Email">
          <Input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
          />
        </FormField>
      </div>

      <FormField htmlFor="message" label="Message">
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about your project or opportunity..."
        />
      </FormField>

      {status === "error" && (
        <div className="flex items-center gap-2 text-sm text-red-700 dark:text-red-400" role="alert">
          <AlertCircle className="w-4 h-4 shrink-0" />
          Something went wrong. Please try again or email me directly.
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="lg" disabled={status === "loading"} className="w-full sm:w-auto">
          {status === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send message
            </>
          )}
        </Button>
        <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
          <a href={`mailto:${portfolioData.email}`}>
            <Mail className="w-4 h-4" />
            Email directly
          </a>
        </Button>
      </div>
    </form>
  )
}
