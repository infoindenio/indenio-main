import { Link } from "react-router-dom";
import { posts, getPost } from "../data/blog";
import { getService, waLink } from "../data/site";
import { PageHero, SectionHead, CtaBand } from "../components/ui";

const cover = (slug) => `/assets/img/blog/${slug}.webp`;
const fmt = (d) => new Date(`${d}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function PostCard({ p, delay = 0 }) {
  return (
    <Link to={`/blog/${p.slug}`} className="post-card reveal" style={{ "--d": `${delay}s` }}>
      <div className="post-cover">
        <img src={cover(p.slug)} alt={p.title} loading="lazy" decoding="async" width="1200" height="630" />
      </div>
      <div className="post-body">
        <div className="post-meta">{fmt(p.date)} · {p.readTime} min read</div>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <span className="link-arrow">Read article <i className="bi bi-arrow-right" /></span>
      </div>
    </Link>
  );
}

export function BlogList() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Web design, SEO & marketing tips for growing businesses"
        text="Practical, plain-English guides for small businesses in the UK, USA and Australia: website costs, WordPress, WooCommerce, SEO and more."
        crumbs={[{ label: "Blog" }]}
      />
      <section className="section">
        <div className="container">
          <div className="posts">
            {posts.map((p, i) => <PostCard key={p.slug} p={p} delay={(i % 3) * 0.06} />)}
          </div>
        </div>
      </section>
      <CtaBand title="Need help with your website or SEO?" />
    </>
  );
}

function Block({ b }) {
  if (b.h2) return <h2>{b.h2}</h2>;
  if (b.h3) return <h3>{b.h3}</h3>;
  if (b.p) return <p>{b.p}</p>;
  if (b.ul) return <ul>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
  if (b.ol) return <ol>{b.ol.map((x) => <li key={x}>{x}</li>)}</ol>;
  if (b.tip)
    return (
      <div className="post-tip">
        <i className="bi bi-lightbulb" />
        <div>
          <p>{b.tip}</p>
          <a className="btn btn-wa btn-sm" href={waLink("Hi Indenio, I read your blog and would like some help.")} target="_blank" rel="noopener noreferrer">
            <i className="bi bi-whatsapp" /> Chat on WhatsApp
          </a>
        </div>
      </div>
    );
  return null;
}

const relatedService = { "Web Development": "web", "E-commerce": "ecommerce", SEO: "seo", Business: "web" };

export function BlogPost({ slug }) {
  const p = getPost(slug);
  const more = posts.filter((x) => x.slug !== slug).slice(0, 3);
  const svc = getService(relatedService[p.category] || "web");

  return (
    <>
      <section className="page-hero post-hero">
        <div className="hero-bg"><div className="grid-bg" /><div className="blob b1" /></div>
        <div className="container">
          <span className="eyebrow">{p.category}</span>
          <h1>{p.title}</h1>
          <p>{p.description}</p>
          <div className="crumbs">
            <Link to="/">Home</Link><i className="bi bi-chevron-right" />
            <Link to="/blog">Blog</Link><i className="bi bi-chevron-right" />
            <span className="text-mint">{p.category}</span>
            <span className="post-meta-inline">· {fmt(p.date)} · {p.readTime} min read</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="banner reveal zoom"><img src={cover(p.slug)} alt={p.title} width="1200" height="630" /></div>
          <div className="post-layout">
            <article className="post-content">
              {p.body.map((b, i) => <Block key={i} b={b} />)}
            </article>
            <aside className="side-card">
              <h4>Related service</h4>
              <Link to={svc.path} className="svc on">{svc.title} <i className="bi bi-arrow-right" /></Link>
              <div className="help">
                <h4 style={{ marginBottom: 0 }}>Free consultation</h4>
                <p>Tell us about your project and get a clear, fixed quote within 24 hours.</p>
                <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener noreferrer"><i className="bi bi-whatsapp" /> WhatsApp Us</a>
                <Link className="btn btn-ghost" to="/contact" style={{ marginTop: 10, width: "100%" }}>Contact Form</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="sec-row">
            <SectionHead eyebrow="Keep reading" title="More from the blog" />
            <Link className="btn btn-ghost reveal" to="/blog">All Articles <i className="bi bi-arrow-right" /></Link>
          </div>
          <div className="posts">{more.map((x, i) => <PostCard key={x.slug} p={x} delay={i * 0.06} />)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
