import { useEffect, useRef, useState } from 'react'
import { img, products, favourites, collections, values, posts, fmt, instagram } from './data.js'
import { Icon, icons, Btn, Mark } from './Layout.jsx'

// Cut-out Idosell product shots (tees /img/p/<id>-n, delicacies /img/p/<id>) sit on a warm studio backdrop.
export const isStudio = (src) => /\/p\/\d+/.test(src)

export function ProductCard({ p }) {
  return (
    <a href={`#/products/${p.slug}`} className="card">
      <div className={'card__media' + (isStudio(p.images[0]) ? ' studio' : '')}>
        <img src={p.images[0]} alt={p.title} loading="lazy" />
        <img src={p.images[1]} alt="" loading="lazy" className="card__alt" />
        {p.badge && <span className="badge">{p.badge}</span>}
      </div>
      <p className="vendor">{p.vendor}</p>
      <p className="card__title">{p.title}</p>
      <p className="price">{p.from && 'From '}{fmt(p.price)}{p.compareAt && <s>{fmt(p.compareAt)}</s>}</p>
      {p.colors && <div className="dots">{p.colors.map((c) => <span key={c} style={{ background: c }} />)}</div>}
    </a>
  )
}

export function ProductCarousel({ title, text, items }) {
  const ref = useRef()
  const [bar, setBar] = useState({ left: 0, width: 100 })
  const go = (d) => ref.current.scrollBy({ left: d * ref.current.clientWidth * 0.75, behavior: 'smooth' })
  const onScroll = () => { const { scrollLeft: l, scrollWidth: w, clientWidth: c } = ref.current; setBar({ left: (l / w) * 100, width: (c / w) * 100 }) }
  useEffect(onScroll, [])
  return (
    <section className="section section--bleed">
      <div className="section__head">
        <div><h2 className="h2">{title}</h2>{text && <p>{text}</p>}</div>
        <div className="arrows">
          <button className="circle" onClick={() => go(-1)} aria-label="Previous"><Icon d={icons.left} size={16} /></button>
          <button className="circle" onClick={() => go(1)} aria-label="Next"><Icon d={icons.right} size={16} /></button>
        </div>
      </div>
      <div className="carousel" ref={ref} onScroll={onScroll}>{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      {items.length > 4 && <div className="progress"><span style={{ left: bar.left + '%', width: bar.width + '%' }} /></div>}
    </section>
  )
}

export function Home() {
  return (
    <>
      <section className="hero">
        <img src={img('hero-tees')} alt="Made for OFWs and Made by OFWs tees on a wooden bench" />
        <div className="hero__content">
          <Mark />
          <h1 className="display"><em>New</em> Lands.<br /><em>Deep</em> Roots.</h1>
          <p className="hero__sub">Philippines · Poland · Everywhere</p>
          <Btn href="#/" className="btn--cream">Explore the Collection</Btn>
        </div>
      </section>

      <section className="section collections">
        {collections.map((c) => (
          <a key={c.title} href="#/" className="tile zoom">
            <img src={img(c.image)} alt="" />
            <span className="h2">{c.title}</span>
          </a>
        ))}
      </section>

      <section className="split">
        <div className="split__media zoom"><img src={img('flatlay-accessories')} alt="" /></div>
        <div className="split__text">
          <h2 className="h2"><em>Made by OFWs,</em> for OFWs.</h2>
          <p>Every piece is designed by Filipinos living and working abroad, for the long flights, the first winters and the trips back home.</p>
          <Btn href="#/pages/about-us" className="btn--outline-light">Our story</Btn>
        </div>
      </section>

      <ProductCarousel title="Poli Pino Favourites" text="Our most-loved pieces this season" items={favourites.map((s) => products.find((p) => p.slug === s))} />

      <section className="overlay">
        <img src={img('traveller')} alt="" />
        <div>
          <h2 className="h1">Wherever you land, <em>carry home with you</em></h2>
          <p>We started Poli Pino for the millions of Filipinos who left home to build a better one. Our pieces are made for that journey.</p>
          <Btn href="#/pages/about-us" className="btn--outline-light overlay__btn">Read our story</Btn>
        </div>
      </section>

      <section className="values">
        {values.map((v) => (
          <div key={v.title}><Icon d={icons[v.icon]} size={40} /><p className="h4">{v.title}</p><p>{v.text}</p></div>
        ))}
      </section>

      <section className="split split--reverse">
        <div className="split__media zoom"><img src={img('folk-embroidery')} alt="" /></div>
        <div className="split__text split__text--brown">
          <p className="subheading">Pinoy x Polska</p>
          <h2 className="h2">Two homes, <em>one table.</em></h2>
          <p>Bayong from Philippine weavers, hand-painted pottery and wycinanki embroidery from Polish makers. Gifts that carry both cultures.</p>
          <Btn href="#/" className="btn--cream">Shop Home + Gifts</Btn>
        </div>
      </section>

      <ProductCarousel title="Home + Gifts" text="Mugs, pottery and handmade pieces from both homes" items={products.filter((p) => p.type === 'heritage')} />


      <section className="section">
        <div className="section__head"><h2 className="h2">Stories from Abroad</h2><Btn href="#/" className="btn--outline">View all</Btn></div>
        <div className="posts">
          {posts.map((p) => (
            <a key={p.title} href="#/" className="post">
              <div className="zoom"><img src={img(p.image)} alt="" loading="lazy" /></div>
              <span className="tag">{p.tag}</span>
              <p className="h5">{p.title}</p>
              <p>{p.text}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section insta">
        <div className="section__head"><div><h2 className="h2">@{instagram.handle}</h2><p>Follow along on Instagram</p></div>
          <a href={`https://www.instagram.com/${instagram.handle}/`} target="_blank" rel="noreferrer" className="btn btn--outline"><span className="btn__content" data-text="Follow us">Follow us</span></a></div>
        <div className="insta__grid">
          {instagram.posts.map((id) => (
            <a key={id} href={`https://www.instagram.com/p/${id}/`} target="_blank" rel="noreferrer" className="zoom"><img src={img(`ig/${id}`)} alt="Poli Pino Pinas on Instagram" loading="lazy" /></a>
          ))}
        </div>
      </section>

      <section className="newsletter">
        <Mark />
        <h2 className="h2">Join the community for new drops, stories and <em>early access</em></h2>
        <form className="inline-form" onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="E-mail" /><Btn className="btn--accent">Subscribe</Btn></form>
        <p className="tiny">Unsubscribe any time. By subscribing you agree to our privacy policy.</p>
      </section>
    </>
  )
}
