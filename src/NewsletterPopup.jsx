import { useEffect, useState } from 'react'
import { img } from './data.js'
import { Btn, Icon, icons, Mark } from './Layout.jsx'

const KEY = 'pp-newsletter-dismissed'

// Shows once, after the visitor scrolls about two screens down. Closing (or subscribing) hides it for good.
export function NewsletterPopup() {
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (localStorage.getItem(KEY)) return
    const on = () => {
      // after ~2 screens of real scrolling (a % of page height misfires while images are still loading)
      if (scrollY > innerHeight * 2) { setOpen(true); removeEventListener('scroll', on) }
    }
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const esc = (e) => e.key === 'Escape' && close()
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])

  const close = () => { setOpen(false); localStorage.setItem(KEY, '1') }
  const submit = (e) => { e.preventDefault(); setDone(true); localStorage.setItem(KEY, '1') }

  return (
    <>
      <div className={'drawer-backdrop popup-backdrop' + (open ? ' show' : '')} onClick={close} />
      <div className={'popup' + (open ? ' show' : '')} role="dialog" aria-modal="true" aria-label="Newsletter" aria-hidden={!open}>
        <div className="popup__media"><img src={img('ig/DgOD38eEU37')} alt="" /></div>
        <div className="popup__body">
          <button className="popup__close" onClick={close} aria-label="Close"><Icon d={icons.close} /></button>
          <Mark />
          {done ? (
            <>
              <h2 className="h2">Salamat! <em>Dziękujemy!</em></h2>
              <p>Your 10% code is on its way to your inbox.</p>
              <Btn className="btn--accent" onClick={close}>Keep browsing</Btn>
            </>
          ) : (
            <>
              <p className="subheading">Join the community</p>
              <h2 className="h2">10% off your <em>first order</em></h2>
              <p>New drops, stories from abroad and early access to limited runs. No spam, only kwento.</p>
              <form className="popup__form" onSubmit={submit}>
                <input type="email" required placeholder="E-mail" aria-label="E-mail" />
                <Btn className="btn--accent btn--full">Get my 10%</Btn>
              </form>
              <button className="popup__skip link-grow" onClick={close}>No thanks</button>
            </>
          )}
        </div>
      </div>
    </>
  )
}
