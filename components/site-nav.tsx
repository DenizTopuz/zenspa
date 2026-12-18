'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { ZenSpaLogo } from '@/components/logo'
import { Phone, X, CalendarCheck, MessageCircle, Menu, MessageSquarePlus } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { href: '/',               label: 'Home' },
  { href: '/over-mij',       label: 'Zen Spa' },
  { href: '/behandelingen',  label: 'Behandelingen' },
  { href: '/parfums',        label: 'Parfums' },
  { href: '/contact',        label: 'Contact' },
]

export function SiteNav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const lightBg = pathname.startsWith('/boeken')
  const dark = scrolled || lightBg

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  // Menu sluit bij navigatie, Escape; achtergrond scrolt niet mee
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // De knop "Menu" in de onderbalk opent dit menu
  useEffect(() => {
    const openMenu = () => setOpen(true)
    window.addEventListener('zenspa:open-menu', openMenu)
    return () => window.removeEventListener('zenspa:open-menu', openMenu)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = prev
    }
  }, [open])

  useEffect(() => {
    const sentinel = document.createElement('div')
    sentinel.setAttribute('aria-hidden', 'true')
    sentinel.style.cssText = 'position:absolute;top:80px;left:0;width:1px;height:1px;pointer-events:none;'
    document.body.prepend(sentinel)

    const obs = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    )
    obs.observe(sentinel)

    const handle = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      setScrolled(y > 60)
    }
    handle()
    window.addEventListener('scroll', handle, { passive: true })
    window.addEventListener('touchmove', handle, { passive: true })
    window.addEventListener('touchend', handle, { passive: true })

    return () => {
      obs.disconnect()
      sentinel.remove()
      window.removeEventListener('scroll', handle)
      window.removeEventListener('touchmove', handle)
      window.removeEventListener('touchend', handle)
    }
  }, [])

  return (
    <>
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 lg:px-6 lg:pt-5',
        !dark && 'px-4 pt-4 md:px-6 md:pt-5'
      )}
    >
      <div
        className={cn(
          'mx-auto flex max-w-[1840px] items-center backdrop-blur-lg transition-all duration-500',
          dark
            ? 'border-b border-foreground/10 bg-background py-3 pl-5 pr-4 md:py-4 md:pl-7 md:pr-5 shadow-[0_2px_16px_rgba(0,0,0,0.08)] lg:rounded-[100px] lg:border lg:bg-white lg:py-4 lg:pl-10 lg:pr-4 lg:shadow-[0_4px_32px_rgba(0,0,0,0.10)]'
            : 'rounded-[100px] border border-white/30 bg-white/18 py-3 pl-3 pr-2 md:py-4 md:pl-6 md:pr-4 shadow-[0_2px_20px_rgba(0,0,0,0.06)] lg:pl-10'
        )}
      >
        {/* Left — nav links (desktop only) */}
        <nav className="hidden flex-1 items-center gap-10 lg:flex" aria-label="Primaire navigatie">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={cn(
                'relative whitespace-nowrap text-[19px] transition-colors duration-300',
                'after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-current after:transition-[width] after:duration-[650ms] after:ease-out hover:after:w-full',
                isActive(l.href)
                  ? cn('font-bold', dark ? 'text-foreground' : 'text-white')
                  : cn('font-medium', dark ? 'text-foreground/65 hover:text-foreground' : 'text-white/85 hover:text-white')
              )}
              aria-current={isActive(l.href) ? 'page' : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Center — logo */}
        <div className="flex min-w-0 flex-1 justify-start lg:flex-none lg:justify-center">
          <Link href="/" aria-label="Zen Spa home">
            <ZenSpaLogo
              className={cn(
                'w-auto transition-all duration-500',
                'h-9 sm:h-10 md:h-12 lg:h-16',
                dark ? 'text-accent' : 'text-white'
              )}
            />
          </Link>
        </div>

        {/* Right — CTA (desktop) + email + phone (mobile) */}
        <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-3 md:gap-4 lg:flex-1">
          {/* Desktop: afspraak CTA */}
          <Link
            href="/boeken"
            className={cn(
              'hidden items-center gap-2 whitespace-nowrap rounded-[84px] border px-8 py-4 text-[18px] font-medium transition-all duration-300 lg:flex',
              dark
                ? 'border-foreground/22 text-foreground hover:bg-foreground hover:text-white'
                : 'border-white/50 text-white hover:bg-white/20'
            )}
          >
            Afspraak maken
          </Link>

          {/* Mobile: phone icon */}
          <a
            href="tel:0653207729"
            aria-label="Bel Çigdem"
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 lg:hidden',
              dark
                ? 'text-foreground/70 hover:bg-accent/10 hover:text-accent'
                : 'text-white/80 hover:bg-white/25'
            )}
          >
            <Phone className="h-5 w-5" aria-hidden />
          </a>

          {/* Mobile: afspraak */}
          <Link
            href="/boeken"
            aria-label="Afspraak maken"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white shadow-[0_2px_12px_rgba(0,0,0,0.18)] transition-all duration-300 hover:bg-accent/85 lg:hidden"
          >
            <CalendarCheck className="h-5 w-5" aria-hidden />
          </Link>

          {/* Mobile: hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="mobiel-menu"
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 lg:hidden',
              dark
                ? 'text-foreground/70 hover:bg-accent/10'
                : 'text-white/80 hover:bg-white/25'
            )}
          >
            <Menu className="h-6 w-6" strokeWidth={1.7} aria-hidden />
          </button>

        </div>
      </div>

    </header>

    {/* Overlay achter het menu */}
    {open && (
      <div
        className="fixed inset-0 z-[69] bg-black/50 lg:hidden"
        onClick={() => setOpen(false)}
        aria-hidden
      />
    )}

    {/* Mobiel menu — schuift vanuit rechts het scherm in */}
    <div
      id="mobiel-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      inert={!open}
      className={cn(
        'fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col overflow-y-auto bg-primary text-primary-foreground shadow-2xl lg:hidden',
        'transition-transform duration-[480ms] ease-[cubic-bezier(0.65,0,0.2,1)] motion-reduce:transition-none'
      )}
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
      }}
    >
      <div className="flex items-center px-5 py-4">
        <Link href="/" aria-label="Zen Spa home" onClick={() => setOpen(false)}>
          <ZenSpaLogo className="h-10 w-auto text-primary-foreground" />
        </Link>
      </div>

      <nav aria-label="Mobiel menu" className="flex flex-1 flex-col justify-end gap-0 px-6 pb-6 pt-4">
        {links.map((l, i) => (
          <Link
            key={l.label}
            href={l.href}
            onClick={() => setOpen(false)}
            aria-current={isActive(l.href) ? 'page' : undefined}
            className={cn(
              'font-heading block py-1.5 text-[clamp(28px,8vw,38px)] leading-[1.15] tracking-tight transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
              open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
              isActive(l.href) ? 'italic text-[#E6CF95]' : 'text-primary-foreground'
            )}
            style={{ transitionDelay: open ? `${200 + i * 60}ms` : '0ms' }}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <div
        className={cn(
          'flex flex-col gap-3 px-6 pb-6 transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none',
          open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        )}
        style={{ transitionDelay: open ? '550ms' : '0ms' }}
      >
        <Link
          href="/boeken"
          onClick={() => setOpen(false)}
          className="flex items-center justify-center gap-2 rounded-full bg-[#E6CF95] px-6 py-3 text-[15px] font-semibold text-[#21231B]"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden />
          Afspraak maken
        </Link>
        <div className="flex items-center justify-center gap-6 text-[14px] text-primary-foreground/80">
          <a href="tel:0653207729" className="flex items-center gap-1.5 py-1.5"><Phone className="h-3.5 w-3.5" aria-hidden />Bel Çigdem</a>
          <a href="https://wa.me/31653207729" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-1.5"><MessageCircle className="h-3.5 w-3.5" aria-hidden />WhatsApp</a>
        </div>
        <Link
          href="/feedback"
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-5 text-[14px] font-medium text-primary-foreground"
        >
          <MessageSquarePlus className="h-4 w-4" aria-hidden />
          Tip of foutje melden
        </Link>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Sluit menu"
          className="mx-auto mt-4 flex h-12 w-12 items-center justify-center rounded-full border border-primary-foreground/30 text-primary-foreground transition-colors hover:bg-primary-foreground/10"
        >
          <X className="h-5 w-5" strokeWidth={1.4} aria-hidden />
        </button>
      </div>
    </div>
    </>
  )
}
