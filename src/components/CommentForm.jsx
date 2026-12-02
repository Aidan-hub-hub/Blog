import { useState } from 'react'

function CommentForm({ onAddComment }) {
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const author = name.trim()
    const text = comment.trim()
    if (!author || !text) {
      setError('Enter your name and a comment before submitting.')
      return
    }

    setError('')
    setIsSubmitting(true)
    try {
      await onAddComment({ name: author, body: text })
      setName('')
      setComment('')
    } catch (submitError) {
      setError(submitError.message || 'Unable to submit your comment.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <label htmlFor="comment-name">Name</label>
      <input
        id="comment-name"
        name="name"
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />
      <label htmlFor="comment-text">Comment</label>
      <textarea
        id="comment-text"
        name="comment"
        placeholder="What are your thoughts?"
        value={comment}
        onChange={(event) => setComment(event.target.value)}
        rows="3"
        required
      />
      <div className="form-actions">
        <span className="form-hint">Be kind. Keep it thoughtful.</span>
        <button className="submit-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </div>
    </form>
  )
}

export default CommentForm
