
import contactHeroImage from "../assets/landing-banner-background.jpeg";

export default function Contact() {
  return (
    <>
      <section className="about-hero">
        <img
          src={contactHeroImage}
          alt=""
          className="about-hero-image"
        />

        <div className="about-hero-overlay" />

        <div className="container about-hero-content">
          <h1>Contact Us</h1>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container">
          <div className="contact-section-heading">
            <p className="eyebrow">Get in touch</p>
            <h2>Tell us how we can help.</h2>
            <p>
              Have a question or need accounting and tax support?
              We'd be happy to hear from you. Reach out or send us
              a message to start the conversation.
            </p>
          </div>

          <div className="contact-layout">
            {/* Contact information */}
            <aside className="contact-info-panel">
              <div className="contact-panel-heading">
                <span>CONTACT INFORMATION</span>
                <h3>We'd love to hear from you.</h3>
                <p>
                  Whether you're an individual or a business owner,
                  we're here to help with your accounting and tax needs.
                </p>
              </div>

              <div className="contact-info-list">

                {/* Address */}
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <svg viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="1.7"
                      strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </div>

                  <div>
                    <span>Office Address</span>
                    <address>
                      178 Alma St, Unit 3
                      <br />
                      Rockwood, ON N0B 2K0
                    </address>

                    <a
                      className="contact-info-link"
                      href="https://www.google.com/maps/search/?api=1&query=178+Alma+St+Unit+3%2C+Rockwood%2C+ON+N0B+2K0"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Directions <span>↗</span>
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <svg viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="1.7"
                      strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </div>

                  <div>
                    <span>Email</span>
                    <a href="mailto:info@bhattiaccounting.com">
                      info@bhattiaccounting.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <svg viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="1.7"
                      strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.9v3a2 2 0 0 1-2.2 2
                        19.8 19.8 0 0 1-8.6-3.1
                        19.4 19.4 0 0 1-6-6
                        19.8 19.8 0 0 1-3.1-8.6
                        A2 2 0 0 1 4.1 2h3
                        a2 2 0 0 1 2 1.7
                        c.1 1.1.4 2.2.8 3.2
                        a2 2 0 0 1-.5 2.1L8.1 10.3
                        a16 16 0 0 0 5.6 5.6l1.3-1.3
                        a2 2 0 0 1 2.1-.5
                        c1 .4 2.1.7 3.2.8
                        a2 2 0 0 1 1.7 2Z" />
                    </svg>
                  </div>

                  <div>
                    <span>Phone</span>
                    <a href="tel:+15198564952">
                      +1 (519) 856-4952
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <svg viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="1.7"
                      strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </div>

                  <div>
                    <span>Office Hours</span>
                    <div className="contact-hours">
                      <span>Monday – Friday</span>
                      <strong>9:00 AM – 5:00 PM</strong>
                    </div>
                  </div>
                </div>

              </div>
            </aside>

            {/* Contact form */}
            <div className="contact-form-card">
              <div className="contact-form-heading">
                <p className="eyebrow">Send an inquiry</p>
                <h3>Let's start a conversation.</h3>
                <p>
                  Fill out the form below and tell us a little about
                  what you're looking for.
                </p>
              </div>

              <form
                className="contact-form"
                onSubmit={(event) => event.preventDefault()}
              >
                <div className="contact-form-grid">
                  <div className="contact-field">
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="_replyto"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <div className="contact-field contact-field-full">
                    <label htmlFor="message">How can we help?</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="7"
                      placeholder="Tell us a little about what you need..."
                      required
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="button button-orange contact-submit"
                >
                  Send Message <span>→</span>
                </button>

                <p className="contact-form-note">
                  We look forward to hearing from you.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}