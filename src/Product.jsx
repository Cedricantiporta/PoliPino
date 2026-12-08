import { useState } from 'react'
import { products, faq, img, fmt } from './data.js'
import { Icon, icons, Btn } from './Layout.jsx'
import { ProductCarousel, isStudio } from './Home.jsx'

const Stars = ({ n }) => <span className="stars">{'★'.repeat(n)}</span>

export function Product({ p, addToCart }) {
  const [color, setColor] = useState(p.colors?.[0])
  const variant = p.variants?.find((v) => v.hex === color)
  const images = variant?.images ?? p.images.filter((s, i, a) => a.indexOf(s) === i)
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)
  const [zoom, setZoom] = useState(null)
  const others = products.filter((x) => x !== p)

  return (
    <>
      <section className="pdp">
        <div className={'gallery' + (images.length === 2 ? ' gallery--pair' : '')}>
          {images.map((src, i) => (
            <button key={src} className={(i === 0 && images.length !== 2 ? 'gallery__main' : '') + (isStudio(src) ? ' studio' : '')} onClick={() => setZoom(src)}><img src={src} alt="" /></button>
          ))}
        </div>

        <div className="pdp__info">
          <div className="row"><p className="vendor">{p.vendor}</p><a href="#reviews" className="rating"><Stars n={p.rating} /> {p.reviews} reviews</a></div>
          <h1 className="h2">{p.title}</h1>
          <p className="price price--lg">{p.from && 'From '}{fmt(p.price)}{p.compareAt && <s>{fmt(p.compareAt)}</s>}</p>

          {p.colors && (
            <div className="variant">
              <p>Colour{variant && <>: <span className="muted">{variant.name}</span></>}</p>
              <div className="swatches">
                {p.colors.map((c) => <button key={c} style={{ background: c }} className={c === color ? 'on' : ''} onClick={() => setColor(c)} aria-label={p.variants?.find((v) => v.hex === c)?.name ?? c} />)}
              </div>
            </div>
          )}

          {p.sizes && (
            <div className="variant">
              <div className="row"><p>Size: <span className="muted">{size}</span></p><a href="#/" className="link-grow tiny-link">Size guide</a></div>
              <div className="sizes">{p.sizes.map((s) => <button key={s} className={s === size ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>)}</div>
            </div>
          )}

          <p className="stock"><span className="dot" /> In stock, ready to ship</p>

          <div className="buy">
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease"><Icon d={icons.minus} size={14} /></button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase"><Icon d={icons.plus} size={14} /></button>
            </div>
            <Btn className="btn--accent btn--full" onClick={() => addToCart(p, qty, (variant?.name ?? '') + (p.sizes ? ' / ' + size : ''), images[0])}>Add to cart</Btn>
          </div>
          <p className="tiny center">Pay later with BLIK or PayPo — 3 ×  {fmt(Math.round(p.price / 3))}</p>

          <div className="features">
            {p.features.map((f, i) => <div key={f}><span className="value-icon">{['☀', '❦', '◎'][i]}</span><p>{f}</p></div>)}
          </div>

          <div className="rte">
            {p.description.map((t) => <p key={t}>{t}</p>)}
            <ul>{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>

          {['Size + fit', 'Care guide', 'Shipping + Returns'].map((t) => (
            <details key={t} className="accordion"><summary>{t}</summary><p>Placeholder content for “{t}”. Replace with real copy.</p></details>
          ))}

          <p className="mini-title">Others also chose</p>
          <div className="mini-cards">
            {others.slice(0, 2).map((o) => (
              <a key={o.slug} href={`#/products/${o.slug}`}><img src={o.images[0]} alt="" /><p>{o.title}</p><p className="muted">{fmt(o.price)}</p></a>
            ))}
          </div>

          <div className="trust-box">
            <p className="subheading">Buy with confidence</p>
            <p>Free shipping in Poland over 200 zł, shipping to the Philippines, and 30 days to return.</p>
          </div>
          <Btn className="btn--olive btn--full">Need help? Chat with us</Btn>
        </div>
      </section>

      <section className="section center bg-soft">
        <p className="subheading">{p.vendor}</p>
        <h2 className="h2"><em>Made by OFWs,</em> for OFWs.</h2>
        <p className="narrow">Every design starts with a story from our community abroad — and ends with something you can carry home.</p>
        <div className="multi">
          {[['Designed abroad', 'By Filipinos living in Poland and beyond.', 'flatlay-travel'], ['Natural materials', 'Cotton canvas, fleece and leather that age well.', 'canvas-detail'], ['Made to travel', 'Tested on real flights home, not catalogue trips.', 'airport']].map(([t, d, im]) => (
            <div key={t}><img src={img(im)} alt="" loading="lazy" /><p className="h3">{t}</p><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section className="section faq">
        <div>
          <p className="subheading">FAQ</p>
          <h2 className="h2">Questions? <em>We have answers.</em></h2>
          <p>Shipping home, sizing, returns — quick answers to what our community asks most.</p>
          <Btn href="#/" className="btn--outline">View all</Btn>
        </div>
        <div>{faq.map(([q, a]) => <details key={q} className="accordion"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section className="section center" id="reviews">
        <h2 className="h2">Reviews</h2>
        <p><Stars n={5} /> 5.0 based on {p.reviews} reviews</p>
      </section>

      <ProductCarousel title="You may also like…" items={others} />

      {zoom && (
        <div className="lightbox" onClick={() => setZoom(null)}>
          <img src={zoom} alt="" />
          <button aria-label="Close"><Icon d={icons.close} /></button>
        </div>
      )}
    </>
  )
}
