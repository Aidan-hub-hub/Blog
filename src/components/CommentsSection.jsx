import CommentForm from './CommentForm.jsx'

function CommentsSection({
  comments,
  commentsLoading,
  commentsError,
  onAddComment,
}) {
  return (
    <section className="comments-section" aria-labelledby="comments-title">
      <div className="section-heading">
        <div>
          <h2 id="comments-title">Comments</h2>
        </div>
      </div>

      <CommentForm onAddComment={onAddComment} />

      {commentsLoading && (
        <p className="status-message">Loading comments...</p>
      )}
      {commentsError && (
        <p className="status-message error-message" role="alert">
          {commentsError}
        </p>
      )}
      {!commentsLoading && !commentsError && comments.length === 0 ? (
        <p className="empty-comments">No comments yet. Be the first to comment!</p>
      ) : null}
      {!commentsLoading && comments.length > 0 && (
        <ul className="comment-list" aria-live="polite">
          {comments.map((comment) => (
            <li className="comment-item" key={comment.id}>
              <div className="comment-body">
                <p className="comment-author">{comment.name}</p>
                <p className="comment-text">{comment.body}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default CommentsSection
