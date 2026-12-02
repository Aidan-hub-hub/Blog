import { Link } from 'react-router'
import { useAuth } from '../context/useAuth.js'

function HomePage() {
  const { user } = useAuth()

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-copy">
          <p className="home-eyebrow">A SPOT TO SHARE ALL MY AWESOME ADVENTURES</p>
          <h1>This is gonna be exhilerating... get excited!</h1>
          <p className="home-description">
            Adventures with Aidan! is an awesome spot where I share all of the
            amazing stuff that happens in my everyday life!
          </p>
          <div className="home-actions">
            <Link className="home-button home-button-primary" to="/blog">
              Explore the blog <span aria-hidden="true">→</span>
            </Link>
            {!user && (
              <Link className="home-button home-button-secondary" to="/login">
                Log in
              </Link>
            )}
          </div>
          <p className="home-note">
            {user
              ? `Welcome back, ${user.username}.`
              : 'Things are about to get a little azy-cray...'}
          </p>
        </div>

        <aside className="home-feature" aria-label="About the blog">
          <div className="feature-mark" aria-hidden="true">😎</div>
          <p className="feature-label">THE AIDAN SHOW</p>
          <h2>Watch me have the time of my life!</h2>
          <div className="feature-divider" />
          <p className="feature-meta">Get ready... to get jealous!</p>
          <span className="feature-number" aria-hidden="true">01</span>
        </aside>
      </section>

      <section className="home-bottom" aria-label="What you can do">
        <p>NEW POSTS BI-HOURLY</p>
        <p>COOLEST BLOG EVER</p>
        <p>JOIN MY PATREON</p>
      </section>
    </main>
  )
}

export default HomePage
