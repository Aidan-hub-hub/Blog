import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import BlogPost from '../components/BlogPost.jsx'
import CommentsSection from '../components/CommentsSection.jsx'
import { getRecentDisplayDate } from '../utils/date.js'
import { authorOverrides } from '../data/authors.js'

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Please try again.`)
  }
  return response.json()
}

function IndividualPostPage() {
  const { postId } = useParams()
  const [post, setPost] = useState(null)
  const [user, setUser] = useState(null)
  const [displayDate, setDisplayDate] = useState('')
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [commentsLoading, setCommentsLoading] = useState(true)
  const [error, setError] = useState('')
  const [authorError, setAuthorError] = useState('')
  const [commentsError, setCommentsError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchPostDetails() {
      setLoading(true)
      setCommentsLoading(true)
      setPost(null)
      setUser(null)
      setDisplayDate('')
      setComments([])
      setError('')
      setAuthorError('')
      setCommentsError('')

      try {
        const postData = await fetchJson(
          `https://jsonplaceholder.typicode.com/posts/${postId}`,
          controller.signal,
        )
        setPost(postData)
        setDisplayDate(getRecentDisplayDate())

        const [userResult, commentsResult] = await Promise.allSettled([
          fetchJson(
            `https://jsonplaceholder.typicode.com/users/${postData.userId}`,
            controller.signal,
          ),
          fetchJson(
            `https://jsonplaceholder.typicode.com/posts/${postId}/comments`,
            controller.signal,
          ),
        ])

        if (controller.signal.aborted) return

        if (userResult.status === 'fulfilled') {
          setUser({
            ...userResult.value,
            ...(authorOverrides[postData.userId] || {}),
          })
        } else {
          setAuthorError('Author details could not be loaded.')
        }

        if (commentsResult.status === 'fulfilled') {
          setComments(commentsResult.value)
        } else {
          setCommentsError('Comments could not be loaded. Please try again.')
        }
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'This post could not be loaded.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
          setCommentsLoading(false)
        }
      }
    }

    fetchPostDetails()
    return () => controller.abort()
  }, [postId])

  async function addComment(comment) {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postId}/comments`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=UTF-8' },
        body: JSON.stringify({
          postId: Number(postId),
          name: comment.name,
          body: comment.body,
        }),
      },
    )

    if (!response.ok) {
      throw new Error('Your comment could not be submitted. Please try again.')
    }

    const savedComment = await response.json()
    setComments((currentComments) => [savedComment, ...currentComments])
    setCommentsError('')
    setCommentsLoading(false)
  }

  if (loading) {
    return (
      <main className="main-content">
        <p className="status-message" role="status">
          Loading post...
        </p>
      </main>
    )
  }

  if (error || !post) {
    return (
      <main className="main-content">
        <section className="message-card">
          <h1>Post unavailable</h1>
          <p className="error-message" role="alert">
            {error || 'That post could not be found.'}
          </p>
          <Link className="read-link" to="/blog">
            Back to all posts
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="main-content">
      <Link className="back-link" to="/blog">
        <span aria-hidden="true">←</span> All posts
      </Link>
      <article className="post-card">
        <BlogPost post={post} user={user} displayDate={displayDate} />
        {authorError && (
          <p className="status-message error-message" role="alert">
            {authorError}
          </p>
        )}
        <CommentsSection
          comments={comments}
          commentsLoading={commentsLoading}
          commentsError={commentsError}
          onAddComment={addComment}
        />
      </article>
    </main>
  )
}

export default IndividualPostPage
