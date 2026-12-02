import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <main className="main-content">
      <section className="message-card">
        <p className="section-eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link className="read-link" to="/">
          Back to the blog
        </Link>
      </section>
    </main>
  )
}

export default NotFoundPage
