import { useState } from "react";
import Footer from "../../components/Footer/Footer";

import "./Contact.css";
import contactBanner from "../../assets/backgrounds/factory-interior-banner.jpg";

import phoneIcon from "../../assets/icons/contact-phone-icon.png";
import emailIcon from "../../assets/icons/email-icon.png";
import addressIcon from "../../assets/icons/address-icon.png";
import factoryImage from "../../assets/backgrounds/factory-footer-bg.png";
import contactUsIcon from "../../assets/icons/contact-section-label.png";

import contactMap from "../../assets/images/contact/contact-location-map.png";

function Container() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (

    <>
    <section
      className="contact-banner"
      style={{
        backgroundImage: `url("${contactBanner}")`,
      }}
    >

      <div className="contact-banner-content">
        <h1>
          Contact <strong>us</strong>
        </h1>

        <p>
          <span>Home</span>
          <span className="breadcrumb-dot">•</span>
          <span className="breadcrumb-active">Contact Us</span>
        </p>
      </div>
    </section>


      <section className="contact-section">
      <div
        className="contact-section-bg"
        style={{ backgroundImage: `url("${factoryImage}")` }}
      />

      <div className="contact-section-container">
        {/* Left Content */}
        <div className="contact-info">
          <p className="contact-label">
            <img src={contactUsIcon} alt="" />
            <span>CONTACT US</span>
          </p>

          <h2>
            Get in touch <strong>with us</strong>
          </h2>

          <p className="contact-description">
            Reach out for any inquiries, support, or to discuss how we can
            meet your industrial needs.
          </p>

          <div className="contact-info-item">
            <div className="contact-icon">
              <img src={phoneIcon} alt="" />
            </div>
            <div>
              <h3>Contact</h3>
              <p>+1.809.120.670</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">
              <img src={emailIcon} alt="" />
            </div>
            <div>
              <h3>E-mail</h3>
              <p>info@domainname.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">
              <img src={addressIcon} alt="" />
            </div>
            <div>
              <h3>Our Address</h3>
              <p>37 San Juan Lane Graaf Florisstraat 22A, 3021 CH</p>
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="contact-form-card">
          <h2>
            Contact <strong>me</strong>
          </h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-name-fields">
              <input type="text" name="firstName" placeholder="Enter first name" aria-label="First name" autoComplete="given-name" required />
              <input type="text" name="lastName" placeholder="Enter last name" aria-label="Last name" autoComplete="family-name" required />
            </div>

            <input type="email" name="email" placeholder="Enter your e-mail" aria-label="Email address" autoComplete="email" required />

            <input type="tel" name="phone" placeholder="Enter your phone no." aria-label="Phone number" autoComplete="tel" />

            <textarea name="message" placeholder="Write Message" aria-label="Your message" rows="4" required />

            <button type="submit">Submit Message</button>
            {submitted && <p className="contact-form-success" role="status">Thank you! Your message is ready. Please contact us by phone or email to send it to our team.</p>}
          </form>
        </div>
      </div>
    </section>


    {/* Contact Map Section */}
<section className="contact-map-section">
  <img
    src={contactMap}
    alt="Our location map"
    className="contact-map-image"
  />
</section>


<Footer/>
    
    </>

  );
}

export default Container;

