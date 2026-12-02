import { useState } from 'react'

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    event.currentTarget.reset()
    setSubmitted(true)
  }

  return (
    <main className="main-content">
      <section className="page-intro">
        <h1>Contact</h1>
        <p>Have a question?</p>
      </section>

      <section className="contact-card">
        {submitted && (
          <p className="form-success" role="status">
            Thanks for reaching out.
          </p>
        )}
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Your name"
            required
          />
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
          />
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Write your message..."
            rows="5"
            required
          />
          <button className="submit-button" type="submit">
            Send message
          </button>
        </form>
      </section>
    </main>
  )
}

export default ContactPage
