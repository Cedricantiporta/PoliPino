import { useEffect, useRef, useState } from 'react'
import { searchProducts, popularSearches, fmt, products } from './data.js'
import { Icon, icons } from './Layout.jsx'
import { ProductCard, isStudio } from './Home.jsx'

const go = (q) => { location.hash = `#/search/${encodeURIComponent(q.trim())}` }

// Right-side search drawer (like the reference theme): live results while typing, Enter opens the full results page.
export function SearchPanel({ open, close }) {
  const [q, setQ] = useState('')
  const input = useRef()
  useEffect(() => {
    if (!open) return
    input.current?.focus()
    const esc = (e) => e.key === 'Escape' && close()
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open, close])

  const results = searchProducts(q)
  const submit = (e) => { e.preventDefault(); if (q.trim()) { go(q); close() } }

  return (
    <>
      <div className={'drawer-backdrop' + (open ? ' show' : '')} onClick={close} />
      <aside className={'drawer drawer--right search-drawer' + (open ? ' show' : '')} role="dialog" aria-label="Search">
        <div className="drawer__head"><p className="h5">Search</p><button onClick={close} aria-label="Close search"><Icon d={icons.close} /></button></div>
        <form className="search-bar" onSubmit={submit}>
          <Icon d={icons.search} />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tees, bayong, pancit…" aria-label="Search products" />
          {q && <button type="button" className="link" onClick={() => setQ('')}>Clear</button>}
        </form>

        {!q && (
          <div className="search-popular">
            <p className="subheading faded">Popular searches</p>
            <div className="chips">{popularSearches.map((t) => <button key={t} className="chip" onClick={() => setQ(t)}>{t}</button>)}</div>
          </div>
        )}

        {q && (
          results.length ? (
            <>
              <div className="search-results">
                {results.slice(0, 6).map((p) => (
                  <a key={p.slug} href={`#/products/${p.slug}`} className="search-hit" onClick={close}>
                    <span className={'search-hit__img' + (isStudio(p.images[0]) ? ' studio' : '')}><img src={p.images[0]} alt="" /></span>
                    <span><span className="vendor">{p.vendor}</span><br />{p.title}<br /><span className="muted">{fmt(p.price)}</span></span>
                  </a>
                ))}
              </div>
              <a href={`#/search/${encodeURIComponent(q)}`} className="btn btn--outline search-all" onClick={close}>
                <span className="btn__content" data-text={`View all ${results.length} results`}>View all {results.length} results</span>
              </a>
            </>
          ) : <p className="search-empty">No results for “{q}”. Try “tee”, “hoodie” or “pancit”.</p>
        )}
      </aside>
    </>
  )
}

// Full results page at #/search/<query>
export function SearchPage({ query }) {
  const [q, setQ] = useState(query)
  useEffect(() => setQ(query), [query])
  const results = searchProducts(query)
  return (
    <section className="section">
      <div className="search-page__head">
        <p className="subheading faded">Search</p>
        <h1 className="h1">{results.length} {results.length === 1 ? 'result' : 'results'} for “{query}”</h1>
        <form className="search-bar search-bar--page" onSubmit={(e) => { e.preventDefault(); if (q.trim()) go(q) }}>
          <Icon d={icons.search} />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
        </form>
      </div>
      {results.length ? (
        <div className="grid">{results.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      ) : (
        <>
          <p className="search-empty">Nothing matched. You might like these:</p>
          <div className="grid">{products.slice(0, 4).map((p) => <ProductCard key={p.slug} p={p} />)}</div>
        </>
      )}
    </section>
  )
}
