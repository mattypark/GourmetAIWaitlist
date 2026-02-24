'use client'

const footerLinks = [
  { name: 'how it works', href: '#how-it-works' },
  { name: 'support', href: '#support' },
  { name: 'privacy', href: '#privacy' },
]

export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-[1400px] mx-auto flex flex-col tablet:flex-row justify-between items-center gap-6">
        {/* Logo */}
        <a href="/" className="gourmet-ai-logo text-ink">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 3C10.5 3 9 4.5 9 6.5C9 8 10 9 10 9H14C14 9 15 8 15 6.5C15 4.5 13.5 3 12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M8 9H16C16 9 17 10 17 11.5C17 13 16 14 16 14H8C8 14 7 13 7 11.5C7 10 8 9 8 9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 14V20H15V14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 17H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Gourmet AI</span>
        </a>

        {/* Links */}
        <div className="flex items-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-ink-secondary hover:text-ink transition-colors duration-200 relative group"
            >
              {link.name}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-ink group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-xs text-ink-tertiary">
          &copy; 2026 Gourmet AI
        </p>
      </div>
    </footer>
  )
}
