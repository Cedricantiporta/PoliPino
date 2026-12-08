import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import './styles.css'
import { Layout } from './Layout.jsx'
import { Home } from './Home.jsx'
import { Product } from './Product.jsx'
import { SearchPage } from './Search.jsx'
import { About } from './About.jsx'
import { products } from './data.js'

// Hash routing: #/ = home, #/products/<slug> = product page. Works on Vercel with zero config.
function App() {
  const [hash, setHash] = useState(location.hash)
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    const on = () => { setHash(location.hash); setCartOpen(false); window.scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

  const addToCart = (product, qty, color, image) => {
    setCart((c) => {
      const key = product.slug + color
      const hit = c.find((i) => i.key === key)
      return hit ? c.map((i) => (i === hit ? { ...i, qty: i.qty + qty } : i)) : [...c, { key, product, qty, color, image }]
    })
    setCartOpen(true)
  }

  const slug = hash.match(/^#\/products\/(.+)/)?.[1]
  const product = products.find((p) => p.slug === slug)
  const query = hash.match(/^#\/search\/(.*)/)?.[1]

  return (
    <Layout cart={cart} setCart={setCart} cartOpen={cartOpen} setCartOpen={setCartOpen}>
      {hash.startsWith('#/pages/about-us') ? <About /> : product ? <Product key={product.slug} p={product} addToCart={addToCart} /> : query !== undefined ? <SearchPage query={decodeURIComponent(query)} /> : <Home />}
    </Layout>
  )
}

createRoot(document.getElementById('root')).render(<App />)
