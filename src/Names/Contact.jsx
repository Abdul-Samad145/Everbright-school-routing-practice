function Contact() {
  return (
    <div className="page-container">
      <h1>Contact Us</h1>
      <p>
        We’d love to hear from you! Whether you are a parent, student, or a
        visitor interested in learning more about Everbright School, feel free
        to reach out to us.
      </p>

      <section>
        <h2>Our Address</h2>
        <p>Everbright School, Greenfield Road, Springfield, USA</p>
        <p>Email: info@everbrightschool.edu</p>
        <p>Phone: +1 (555) 123-4567</p>
      </section>

      <section>
        <h2>Send Us a Message</h2>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

     
    </div>
  );
}

export default Contact;
