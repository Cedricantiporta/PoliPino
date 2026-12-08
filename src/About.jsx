import { img, instagram } from './data.js'
import { Btn, Icon, icons } from './Layout.jsx'

// About Us at #/pages/about-us — same section rhythm as the reference "Despre Noi" page.
const Story = ({ image, sub, title, children, reverse }) => (
  <section className={'story' + (reverse ? ' story--reverse' : '')}>
    <div className="story__media"><img src={img(image)} alt="" loading="lazy" /></div>
    <div className="story__text">
      {sub && <p className="subheading sub-dot">{sub}</p>}
      <h2 className="h1">{title}</h2>
      {children}
    </div>
  </section>
)

const pillars = [
  { icon: 'sun', title: 'Made by OFWs', text: 'Every design starts with a Filipino living and working abroad.' },
  { icon: 'globe', title: 'Two Heritages', text: 'Philippine weaving and Polish folk craft, side by side.' },
  { icon: 'hand', title: 'Small Batches', text: 'Printed and packed in Poland, in small runs that sell out.' },
  { icon: 'heart', title: 'Gives Back', text: 'A share of every order supports OFW families back home.' },
]

export function About() {
  return (
    <>
      <section className="page-banner">
        <img src={img('manila')} alt="" />
        <div>
          <p className="subheading sub-dot">Our Story</p>
          <h1 className="h1">New Lands. <em>Deep Roots.</em></h1>
        </div>
      </section>

      <section className="intro-text">
        <p>Poli Pino is a Filipino–Polish heritage shop, made by OFWs for OFWs. We design pieces that carry home with you — for the long flights, the first winters and the trips back to the people who wait for you.</p>
      </section>

      <Story image="traveller" title={<>Wherever you land, <em>carry home</em></>}>
        <p>More than ten million Filipinos live and work outside the Philippines. Many of us found a second home in Poland — in Warsaw kitchens, Kraków hospitals and Wrocław warehouses, building something better for the family back home.</p>
        <p>Home doesn't stay behind when you leave. It travels in a song, a merienda, a word your lola used to say. Poli Pino exists to make that feeling something you can wear, gift and hold.</p>
        <p>Every piece we make is a small reminder: you are far, but you are not lost.</p>
      </Story>

      <Story image="warsaw" title="How it all began" reverse>
        <p>Poli Pino started at a kitchen table in Warsaw, between night shifts and video calls to Manila. We couldn't find clothing that told our story — not the tourist version of the Philippines, but the real one we carry every day.</p>
        <p>So we drew it ourselves. The taho vendor's morning call. The butanding and the bangka. The bukang-liwayway over the sea. We printed a first run of tees for friends, and the friends asked for more.</p>
        <p>Today Poli Pino is a small team of OFWs designing in Poland, working with Filipino weavers and Polish makers to bring both homes together in one shop.</p>
      </Story>

      <section className="overlay">
        <img src={img('family')} alt="" />
        <div>
          <h2 className="h1">Para sa pamilya. <em>For the family.</em></h2>
          <p>Behind every OFW is a family that waits for the next video call, the next balikbayan box, the next homecoming.</p>
        </div>
      </section>

      <Story image="folk-embroidery" sub="What inspires us" title="Two homes, one table">
        <p>Filipino banig weaving and Polish wycinanki paper-cutting were both born the same way — by hand, at home, passed from one generation to the next. We see ourselves in both.</p>
        <p>We work with weavers in the Philippines and small makers in Poland. We want to know who made each piece, with what, and why — so it carries meaning as well as beauty.</p>
      </Story>

      <Story image="ig/DgLKkdekeFz" sub="How we make" title="Slow, small and with pride" reverse>
        <p>Our tees are printed in Poland in small batches, on heavyweight cotton that lasts through many winters and many washes. Every label carries the sun and the waves — the Philippines, and the sea we crossed.</p>
        <p>We'd rather make fewer things that you keep for years than many things you forget. When a design is gone, it's gone — until the next story.</p>
      </Story>

      <section className="overlay overlay--short">
        <img src={img('ph-coast')} alt="" />
        <div>
          <h2 className="h1">Our Collections</h2>
          <p>Graphic tees, heritage gifts and a taste of home — shipped across Poland.</p>
          <Btn href="#/" className="btn--outline-light">Shop the collection</Btn>
        </div>
      </section>

      <section className="section duo">
        {[
          { image: 'pottery-hands', title: 'Made by hand', text: 'Hand-painted pottery from Polish workshops and woven bayong from Philippine weavers. No two pieces are exactly alike — and that is the point.' },
          { image: 'flatlay-gift', title: 'Made to be given', text: 'Most of what we sell travels on — in a balikbayan box, a birthday parcel or a suitcase home. We pack every order like it is going to someone we love.' },
        ].map((d) => (
          <div key={d.title}>
            <div className="duo__media"><img src={img(d.image)} alt="" loading="lazy" /></div>
            <h3 className="h2">{d.title}</h3>
            <p>{d.text}</p>
          </div>
        ))}
      </section>

      <section className="values">
        {pillars.map((v) => (
          <div key={v.title}><Icon d={icons[v.icon]} size={40} /><p className="h4">{v.title}</p><p>{v.text}</p></div>
        ))}
      </section>

      <section className="insta__grid insta__grid--bleed">
        {instagram.posts.slice(0, 4).map((id) => (
          <a key={id} href={`https://www.instagram.com/p/${id}/`} target="_blank" rel="noreferrer" className="zoom"><img src={img(`ig/${id}`)} alt="Poli Pino Pinas on Instagram" loading="lazy" /></a>
        ))}
      </section>
    </>
  )
}
