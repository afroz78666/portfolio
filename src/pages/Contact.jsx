import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setFormStatus('Message sent! Thank you for reaching out.');
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    setTimeout(() => {
      setFormStatus('');
    }, 5000);
  };

  const handleDownloadResume = () => {
    // This would link to your actual resume file
    const resumeUrl = '/resume.pdf';
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Afroz_Ali_Shah_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="contact-page section">
      <div className="container">
        <div className="contact-header fade-in">
          <h1>Get In Touch</h1>
          <p className="contact-subtitle">Let's work together on your next project</p>
        </div>

        <div className="contact-content">
          <div className="contact-info glass-card fade-in">
            <h2>Contact Information</h2>
            
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div>
                <h3>Email</h3>
                <a href="mailto:afrozalishah60@gmail.com">afrozalishah60@gmail.com</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📱</div>
              <div>
                <h3>Phone</h3>
                <a href="tel:+918483950326">+91 8483950326</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Location</h3>
                <p>Nagpur, Maharashtra, India</p>
              </div>
            </div>

            <div className="contact-socials">
              <h3>Connect With Me</h3>
              <div className="social-buttons">
                <a href="https://github.com/afroz78666/MyPractice" target="_blank" rel="noopener noreferrer" className="social-btn">
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/afroz-ali-shah-7ab52b326" target="_blank" rel="noopener noreferrer" className="social-btn">
                  LinkedIn
                </a>
              </div>
            </div>

            <button onClick={handleDownloadResume} className="btn btn-primary resume-btn">
              📄 Download Resume
            </button>
          </div>

          <form className="contact-form glass-card fade-in" onSubmit={handleSubmit}>
            <h2>Send a Message</h2>
            
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="What's this about?"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="Your message..."
              ></textarea>
            </div>

            {formStatus && (
              <div className="form-status">{formStatus}</div>
            )}

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
