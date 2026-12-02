function BlogPost({ post, user, displayDate }) {
  const content = post.body ?? post.content
  const paragraphs = Array.isArray(content) ? content : [content]

  return (
    <section className="post-content" aria-labelledby="post-title">
      <h1 id="post-title">{post.title}</h1>
      <div className="post-copy">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="post-details">
        <div>
          {user && (
            <>
              <p className="author-name">{user.name}</p>
              <a className="author-email" href={`mailto:${user.email}`}>
                {user.email}
              </a>
            </>
          )}
          {displayDate && <p className="post-date">Date: {displayDate}</p>}
        </div>
      </div>
    </section>
  )
}

export default BlogPost
