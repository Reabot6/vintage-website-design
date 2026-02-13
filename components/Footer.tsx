'use client'

import { ScrollAnimation } from './ScrollAnimation'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Collections',
      links: ['Featured', 'New Arrivals', 'Best Sellers', 'All Items'],
    },
    {
      title: 'Customer Care',
      links: ['Contact Us', 'Shipping Info', 'Returns Policy', 'FAQ'],
    },
    {
      title: 'About',
      links: ['Our Story', 'Our Mission', 'Blog', 'Careers'],
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'],
    },
  ]

  const socialLinks = [
    { name: 'Instagram', icon: '📷', url: '#' },
    { name: 'Twitter', icon: '𝕏', url: '#' },
    { name: 'Pinterest', icon: '📌', url: '#' },
    { name: 'TikTok', icon: '🎵', url: '#' },
  ]

  return (
    <footer className="bg-gradient-to-b from-background to-foreground/5 relative overflow-hidden pt-24 pb-12 border-t border-border">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary mix-blend-multiply filter blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-accent mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Newsletter section */}
        <ScrollAnimation animation="fadeInUp" className="mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16 pb-16 border-b border-border/50">
            <div>
              <h3 className="text-3xl md:text-4xl font-bodoni font-bold text-foreground mb-4">
                Join Our <span className="text-primary">Community</span>
              </h3>
              <p className="text-foreground/70 text-lg">
                Get exclusive access to new collections, artist features, and special vintage finds delivered to your inbox.
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-6 py-3 bg-background border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <button className="px-8 py-3 bg-primary text-white font-bodoni font-bold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </ScrollAnimation>

        {/* Footer content grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          {/* Brand info */}
          <ScrollAnimation animation="fadeInUp" delay={100} className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 rounded flex items-center justify-center bg-primary/10 border border-primary/30">
                <span className="text-primary font-bodoni font-bold text-xl">V</span>
              </div>
              <div>
                <p className="font-bodoni font-bold text-foreground text-sm">@4thevintagevault</p>
                <p className="text-xs text-foreground/50">Est. 2020</p>
              </div>
            </div>
            <p className="text-foreground/70 text-sm leading-relaxed mb-6">
              Curating exquisite vintage pieces that bring timeless prestige to modern living spaces.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  title={social.name}
                  className="w-10 h-10 rounded-full border border-border hover:border-primary bg-background hover:bg-primary/10 flex items-center justify-center transition-all duration-300 transform hover:scale-110 text-lg"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </ScrollAnimation>

          {/* Footer sections */}
          {footerSections.map((section, index) => (
            <ScrollAnimation
              key={section.title}
              animation="fadeInUp"
              delay={200 + index * 100}
            >
              <div>
                <h4 className="font-bodoni font-bold text-foreground mb-4 text-sm uppercase tracking-widest">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-foreground/70 hover:text-primary transition-colors text-sm font-lora"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Bottom bar */}
        <ScrollAnimation
          animation="fadeInUp"
          delay={600}
          className="pt-12 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <p className="text-foreground/60 text-sm text-center md:text-left">
            © {currentYear} @4thevintagevault. All rights reserved. Crafted with care for vintage enthusiasts worldwide.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-foreground/60 hover:text-primary transition-colors text-sm">
              Privacy
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition-colors text-sm">
              Terms
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition-colors text-sm">
              Cookies
            </a>
          </div>
        </ScrollAnimation>
      </div>
    </footer>
  )
}
