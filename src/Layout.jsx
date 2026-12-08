import { useEffect, useRef, useState } from 'react'
import { SearchPanel } from './Search.jsx'
import { NewsletterPopup } from './NewsletterPopup.jsx'
import { brandPaths } from './brandIcons.js'
import { announcements, brand, tagline, nav, img, trust, footerCols, fmt } from './data.js'

// Sun rising over waves, after the brand mark. Placeholder: swap for the real SVG logo.
// Stroke is set in CSS (.mark) so it matches the wordmark's stem weight.
// Brand sun-and-waves mark; a CSS mask so it takes the text colour (black in header, cream on brown).
export const Mark = () => <span className="mark" aria-hidden="true" />

// Menu labels that have a real page; everything else stays a mockup link.
const pages = { 'Our Story': '#/pages/about-us', 'About Us': '#/pages/about-us', 'Made by OFWs': '#/pages/about-us' }
const to = (label) => pages[label] ?? '#/'

const Icon = ({ d, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d={d} /></svg>
)
export const icons = {
  user: 'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm-8 9c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Zm5.3-2.2L21 21',
  bag: 'M4 8h16l-1 13H5L4 8Zm4 0V6a4 4 0 0 1 8 0v2',
  close: 'M5 5l14 14M19 5 5 19',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  // thin line icons for the values + contact strips
  sun: 'M7 15a5 5 0 0 1 10 0M12 4v3M5.6 7.6l2 2M18.4 7.6l-2 2M3 15h2M19 15h2M4 19c2.7-1.3 5.3-1.3 8 0s5.3 1.3 8 0',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3',
  hand: 'M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4',
  heart: 'M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.3 12 20 12 20Z',
  chat: 'M4 5h16v11H9l-5 4V5ZM8 9h8M8 12h5',
  phone: 'M6.5 3.5 9.5 3l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5-.5 3c-.2 1-1 1.5-2 1.5A16 16 0 0 1 5 5.5c0-1 .5-1.8 1.5-2Z',
  truck: 'M2 6h12v10H2zM14 9h4l4 4v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
}
export { Icon }

// Button with the target theme's hover: label slides up, copy rises from below.
export const Btn = ({ href, className = '', children, ...rest }) => {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag href={href} className={'btn ' + className} {...rest}>
      <span className="btn__content" data-text={typeof children === 'string' ? children : undefined}>{children}</span>
    </Tag>
  )
}

function AnnouncementBar() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % announcements.length), 4000)
    return () => clearInterval(t)
  }, [])
  return <div className="announcement">{announcements[i]}</div>
}

function MegaMenu({ item }) {
  return (
    <div className="mega">
      <div className="mega__cols">
        {item.columns.map((c) => (
          <div key={c.title}>
            <p className="subheading faded">{c.title}</p>
            <ul>{c.links.map((l) => <li key={l}><a href={to(l)} className="link-grow">{l}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="mega__promos">
        {item.promos.map((p) => (
          <a key={p.title} href="#/" className="promo">
            <div className="zoom"><img src={img(p.image)} alt="" /></div>
            <p className="h7">{p.title}</p>
            {p.text && <p>{p.text}</p>}
          </a>
        ))}
      </div>
    </div>
  )
}

function Header({ count, openCart }) {
  const [open, setOpen] = useState(null)
  const [drawer, setDrawer] = useState(false)
  const [search, setSearch] = useState(false)
  // Pages with a banner (#/pages/...) get a transparent header over the image until you scroll.
  const [top, setTop] = useState(true)
  const ref = useRef()
  useEffect(() => {
    const on = () => setTop(scrollY < 10)
    const size = () => document.documentElement.style.setProperty('--header-h', ref.current.offsetHeight + 'px')
    size(); addEventListener('scroll', on); addEventListener('resize', size)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', size) }
  }, [])
  const overlay = location.hash.startsWith('#/pages/') && top && !open
  return (
    <header ref={ref} className={'header' + (overlay ? ' header--overlay' : '')} onMouseLeave={() => setOpen(null)}>
      <div className="header__inner">
        <button className="burger" onClick={() => setDrawer(true)} aria-label="Menu"><span /><span /></button>
        <a href="#/" className="logo"><span>{brand}</span></a>
        <nav className="primary-nav">
          {nav.map((n) => (
            <a key={n.label} href={to(n.label)} className={'navlink' + (n.accent ? ' accent' : '') + (open === n.label ? ' active' : '')}
              onMouseEnter={() => setOpen(n.columns ? n.label : null)}>{n.label}</a>
          ))}
        </nav>
        <div className="secondary-nav">
          <a href="#/" aria-label="Account" className="hide-sm"><Icon d={icons.user} /></a>
          <button onClick={() => setSearch(true)} aria-label="Search"><Icon d={icons.search} /></button>
          <button onClick={openCart} aria-label="Cart" className="cart-btn"><Icon d={icons.bag} />{count > 0 && <span className="cart-count">{count}</span>}</button>
        </div>
      </div>
      {open && <MegaMenu item={nav.find((n) => n.label === open)} />}
      <SearchPanel open={search} close={() => setSearch(false)} />

      <div className={'drawer-backdrop' + (drawer ? ' show' : '')} onClick={() => setDrawer(false)} />
      <aside className={'drawer drawer--left' + (drawer ? ' show' : '')}>
        <button className="drawer__close" onClick={() => setDrawer(false)} aria-label="Close"><Icon d={icons.close} /></button>
        {nav.map((n) => (
          <details key={n.label} className="mobile-nav">
            <summary>{n.label}</summary>
            {n.columns?.map((c) => c.links.map((l) => <a key={c.title + l} href={to(l)} onClick={() => setDrawer(false)}>{l}</a>))}
          </details>
        ))}
      </aside>
    </header>
  )
}

function CartDrawer({ cart, setCart, open, close }) {
  const total = cart.reduce((s, i) => s + i.qty * i.product.price, 0)
  return (
    <>
      <div className={'drawer-backdrop' + (open ? ' show' : '')} onClick={close} />
      <aside className={'drawer drawer--right' + (open ? ' show' : '')}>
        <div className="drawer__head"><p className="h5">Cart</p><button onClick={close} aria-label="Close"><Icon d={icons.close} /></button></div>
        <p className="free-ship">Free shipping in Poland over 200 zł</p>
        {cart.length === 0 ? <p className="empty">Your cart is empty.</p> : (
          <div className="cart-lines">
            {cart.map((i) => (
              <div key={i.key} className="cart-line">
                <img src={i.image ?? i.product.images[0]} alt="" />
                <div>
                  <p>{i.product.title}</p>
                  <p className="muted">{i.color && <>{i.color} · </>}{fmt(i.product.price)} · Qty {i.qty}</p>
                  <button className="link" onClick={() => setCart((c) => c.filter((x) => x !== i))}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {cart.length > 0 && <div className="drawer__foot"><div className="row"><span>Total</span><span>{fmt(total)}</span></div><Btn className="btn--accent btn--full">Checkout</Btn></div>}
      </aside>
    </>
  )
}

function Footer() {
  return (
    <>
      <section className="trust">
        {trust.map((t) => (
          <div key={t.title}><Icon d={icons[t.icon]} size={26} /><p className="subheading">{t.title}</p><p>{t.text}</p></div>
        ))}
      </section>
      <footer className="footer">
        <div className="footer__grid">
          <div>
            <a href="#/" className="logo"><span>{brand}</span></a>
            <p>{tagline} Apparel and travel goods for Filipinos building new lives abroad, from the Philippines to Poland, and everywhere in between.</p>
          </div>
          {footerCols.map((c) => (
            <div key={c.title}><p className="subheading">{c.title}</p><ul>{c.links.map((l) => <li key={l}><a href={to(l)} className="link-grow">{l}</a></li>)}</ul></div>
          ))}
          <div>
            <p className="subheading">Newsletter</p>
            <p>Subscribe for news, inspiration and early access to offers.</p>
            <form className="inline-form" onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="E-mail" /><Btn className="btn--accent">Subscribe</Btn></form>
            <p className="tiny">By subscribing you agree to our privacy policy.</p>
          </div>
        </div>
        <div className="footer__bottom">
          <div><p className="tiny">© 2026 · {brand}</p><div className="payments">
            <span title="BLIK" className="pay--dark"><img src="/img/pay/blik.webp" alt="BLIK" /></span>
            <span title="Przelewy24"><img src="/img/pay/przelewy24.webp" alt="Przelewy24" /></span>
            <span title="Visa"><svg viewBox="0 0 24 24" fill="#1A1F71" aria-label="Visa"><path d={brandPaths.visa} /></svg></span>
            <span title="Mastercard"><svg viewBox="0 0 38 24" aria-label="Mastercard"><circle cx="15" cy="12" r="7" fill="#EB001B" /><circle cx="23" cy="12" r="7" fill="#F79E1B" /><path d="M19 6.5a7 7 0 0 1 0 11 7 7 0 0 1 0-11Z" fill="#FF5F00" /></svg></span>
            <span title="GCash"><img src="/img/pay/gcash.svg" alt="GCash" /></span>
          </div></div>
          <div className="socials">
            {[['facebook', 'Facebook', '#/'], ['instagram', 'Instagram', 'https://www.instagram.com/polipinopinas/'], ['tiktok', 'TikTok', '#/'], ['youtube', 'YouTube', '#/']].map(([k, label, href]) => (
              <a key={k} href={href} aria-label={label} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}><svg viewBox="0 0 24 24" fill="currentColor"><path d={brandPaths[k]} /></svg></a>
            ))}
          </div>
        </div>
      </footer>
    </>
  )
}

export function Layout({ children, cart, setCart, cartOpen, setCartOpen }) {
  return (
    <>
      <AnnouncementBar />
      <Header count={cart.reduce((s, i) => s + i.qty, 0)} openCart={() => setCartOpen(true)} />
      <main>{children}</main>
      <Footer />
      <NewsletterPopup />
      <CartDrawer cart={cart} setCart={setCart} open={cartOpen} close={() => setCartOpen(false)} />
    </>
  )
}
