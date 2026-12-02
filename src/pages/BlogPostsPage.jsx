import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getRecentDisplayDate } from '../utils/date.js'
import { authorOverrides } from '../data/authors.js'

function BlogPostsPage() {
  const [posts, setPosts] = useState([])
  const [authors, setAuthors] = useState({})
  const [displayDate, setDisplayDate] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchPosts() {
      try {
        const [postsResult, usersResult] = await Promise.allSettled([
          fetchJson('https://jsonplaceholder.typicode.com/posts', controller.signal),
          fetchJson('https://jsonplaceholder.typicode.com/users', controller.signal),
        ])
        if (controller.signal.aborted) return
        if (postsResult.status === 'rejected') {
          throw postsResult.reason
        }

        setPosts(postsResult.value)
        setDisplayDate(getRecentDisplayDate())
        if (usersResult.status === 'fulfilled') {
          setAuthors(
            Object.fromEntries(
              usersResult.value.map((user) => [
                user.id,
                authorOverrides[user.id]?.name || user.name,
              ]),
            ),
          )
        }
      } catch (fetchError) {
        if (!controller.signal.aborted && fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Unable to load posts.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchPosts()
    return () => controller.abort()
  }, [])

  return (
    <main className="main-content">
      <section className="page-intro">
        <h1>Adventures with Aidan!</h1>
        <p>A day in the life of the chillest guy ever.</p>
        <p className="blog-home-link"><Link to="/">← Back to home</Link></p>
      </section>

      {loading && <p className="status-message">Loading posts...</p>}
      {error && (
        <p className="status-message error-message" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && (
        <section className="post-list" aria-label="All blog posts">
          {posts.map((post) => (
            <article className="post-preview" key={post.id}>
              <h2>
                <Link to={`/posts/${post.id}`}>{post.title}</Link>
              </h2>
              <p className="preview-copy">{post.body.slice(0, 150)}…</p>
              <div className="preview-footer">
                <div className="preview-byline">
                  <span>{authors[post.userId] || 'Author unavailable'}</span>
                  {displayDate && <span>Date: {displayDate}</span>}
                </div>
                <Link className="read-link" to={`/posts/${post.id}`}>
                  Read post <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Please try again.`)
  }
  return response.json()
}

export default BlogPostsPage
