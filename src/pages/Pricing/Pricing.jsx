import Footer from "../../components/Footer/Footer";

import "./Pricing.css";
import pricingBanner from "../../assets/backgrounds/factory-interior-banner.jpg";


// PRICING SECTION IMAGES
import pricingImage from "../../assets/images/pricing/pricing-decoration-stack.png";
import pricingIcon1 from "../../assets/images/pricing/pricing-feature-quality.png";
import pricingIcon2 from "../../assets/images/pricing/pricing-feature-automation.png";
import pricingIcon3 from "../../assets/images/pricing/pricing-feature-support.png";
import pricingIcon4 from "../../assets/images/pricing/pricing-feature-reports.png";
import pricingIcon5 from "../../assets/images/pricing/pricing-feature-technical.png";

import aboutUsIcon from "../../assets/icons/section-label-icon.png";
import tickIcon from "../../assets/icons/check-icon.png";


import whatWeDoImage from "../../assets/backgrounds/industrial-solutions-background.jpg";
import contactNowIcon from "../../assets/icons/contact-call-to-action-arrow.png";
import automationIcon from "../../assets/icons/automation-industry-icon.png";
import qualityIcon from "../../assets/icons/quality-control-icon.png";
import processIcon from "../../assets/icons/process-engineering-icon.png";
import developmentIcon from "../../assets/icons/product-development-icon.png";


import clientImage from "../../assets/images/testimonials/industrial-engineer-testimonial.jpg";
import clientProfile from "../../assets/images/testimonials/client-profile-brooklyn.jpg";
import companyLogos from "../../assets/images/clients/client-logo-strip.png";

import arrowRight from "../../assets/icons/arrow-right-orange.png";
import arrowLeft from "../../assets/icons/arrow-left-orange.png";


function PricingBanner() {
  return (
    <>
    <section
      className="pricing-banner"
      style={{ backgroundImage: `url("${pricingBanner}")` }}
    >

      <div className="pricing-banner-content">
        <h1>
          Pricing <strong>plan</strong>
        </h1>

        <p>
          <span>Home</span>
          <span className="breadcrumb-dot">•</span>
          <span className="breadcrumb-active">Pricing</span>
        </p>
      </div>
    </section>


   
{/* PRICING SECTION */}
<section className="pricing-section">
  <div className="pricing-container">

    <div className="pricing-heading">
      <div className="pricing-title">
        <span className="pricing-label">
          <img src={aboutUsIcon} alt="" />
          PRICING PLAN
        </span>

        <h2>
          Transparent pricing for
          <br />
          <strong>every solution</strong>
        </h2>
      </div>

      <p>
        We believe in providing clear and upfront pricing to ensure
        that you understand the value of our services.
      </p>
    </div>

    <div className="pricing-cards">

      {/* CARD 1 — STACKED LINES */}
      <div className="pricing-card">
        <img
          className="pricing-decoration"
          src={pricingImage}
          alt=""
        />

        <div className="pricing-price">
          <span>$39</span>
          <small>/month</small>
        </div>

        <h3>Advanced Plan</h3>

        <ul className="pricing-feature-list">
          {[
            "Standard Manufacturing Services",
            "Quality Control Checks",
            "Technical Support",
            "Monthly Progress Reports",
          ].map((feature) => (
            <li key={feature}>
              <img src={tickIcon} alt="" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <button type="button" className="pricing-button">
          Purchase Now
        </button>
      </div>

      {/* CARD 2 — GEAR ICON */}
      <div className="pricing-card pricing-card-active">
        <img
          className="pricing-decoration"
          src={pricingIcon1}
          alt=""
        />

        <div className="pricing-price">
          <span>$39</span>
          <small>/month</small>
        </div>

        <h3>Advanced Plan</h3>

        <ul className="pricing-feature-list">
          {[
            "Standard Manufacturing Services",
            "Quality Control Checks",
            "Technical Support",
            "Monthly Progress Reports",
          ].map((feature) => (
            <li key={feature}>
              <img src={tickIcon} alt="" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <button type="button" className="pricing-button">
          Purchase Now
        </button>
      </div>

      {/* CARD 3 — CIRCLE ICON */}
      <div className="pricing-card">
        <img
          className="pricing-decoration"
          src={pricingIcon2}
          alt=""
        />

        <div className="pricing-price">
          <span>$39</span>
          <small>/month</small>
        </div>

        <h3>Advanced Plan</h3>

        <ul className="pricing-feature-list">
          {[
            "Standard Manufacturing Services",
            "Quality Control Checks",
            "Technical Support",
            "Monthly Progress Reports",
          ].map((feature) => (
            <li key={feature}>
              <img src={tickIcon} alt="" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <button type="button" className="pricing-button">
          Purchase Now
        </button>
      </div>

    </div>

    {/* BENEFITS BELOW THE THREE CARDS */}
    <div className="pricing-benefits">
      <div className="pricing-benefit-item">
        <img src={pricingIcon5} alt="" />
        <span>Get 30 day free trial</span>
      </div>

      <div className="pricing-benefit-item">
        <img src={pricingIcon4} alt="" />
        <span>No any hidden fees pay</span>
      </div>

      <div className="pricing-benefit-item">
        <img src={pricingIcon3} alt="" />
        <span>You can cancel anytime</span>
      </div>
    </div>

  </div>
</section>


{/* WHAT WE DO SECTION */}
<section className="what-we-do-section">
  <div className="what-we-do-content">

    {/* LEFT CONTENT */}
    <div className="what-we-do-left">

      

      <div className="what-we-do-label">
        <img src={aboutUsIcon} alt="" />
        <span>WHAT WE DO</span>
      </div>

      <h2>
        Innovative factory and industry
        <br /> 
        <strong>solutions today</strong>
      </h2>

      <div className="what-we-do-cards">

        <div className="what-we-do-card">
          <img src={automationIcon} alt="" />
          <h3>Automation Solutions</h3>
          <p>
            Streamlining processes through
            cutting-edge technology.
          </p>
        </div>

        <div className="what-we-do-card active">
          <img src={qualityIcon} alt="" />
          <h3>Quality Control</h3>
          <p>
            Ensuring product excellence through
            rigorous testing.
          </p>
        </div>

        <div className="what-we-do-card active">
          <img src={processIcon} alt="" />
          <h3>Process Engineering</h3>
          <p>
            Ensuring product excellence through
            rigorous testing.
          </p>
        </div>

        <div className="what-we-do-card">
          <img src={developmentIcon} alt="" />
          <h3>Product Development</h3>
          <p>
            Streamlining processes through
            cutting-edge technology.
          </p>
        </div>

      </div>

      <p className="what-we-do-footer">
        Let’s make something great work together.
        <a href="#contact"> Get Free Quote</a>
      </p>

    </div>

    {/* RIGHT SIDE IMAGE */}
    <div className="what-we-do-right">
      <img
        className="what-we-do-main-image"
        src={whatWeDoImage}
        alt="Worker grinding metal in a factory"
      />

      <a
        href="#contact"
        className="what-we-do-contact"
        aria-label="Contact us"
      >
        <img src={contactNowIcon} alt="" />
      </a>
    </div>

  </div>
</section>


{/* TESTIMONIAL SECTION */}
<section className="testimonial-section">
  <div className="testimonial-container">
    <div className="testimonial-content">
      {/* Left image */}
      <div className="testimonial-image">
        <img src={clientImage} alt="Factory engineer working with machinery" />
      </div>

      {/* Right content */}
      <div className="testimonial-details">
        <div className="testimonial-label">
           <img src={aboutUsIcon} alt="" />
          <span>OUR CLIENT SAY</span>
        </div>

        <h2>
          What our satisfied clients
          <br />
          <strong>are saying</strong>
        </h2>

        <p className="testimonial-review">
          "The team’s attention to detail and commitment to quality
          exceeded our expectations. They delivered on time, and their
          innovative solutions improved our production efficiency by 30%.
          Highly recommended!"
        </p>

        <div className="testimonial-bottom">
          <div className="testimonial-author">
            <img src={clientProfile} alt="Brooklyn Simmons" />

            <div>
              <h3>Brooklyn Simmons</h3>
              <p>Homeowner</p>
            </div>
          </div>

          <div className="testimonial-arrows">
            <button type="button" aria-label="Previous testimonial">
              <img src={arrowLeft} alt="" />
            </button>

            <button type="button" aria-label="Next testimonial">
              <img src={arrowRight} alt="" />
            </button>
          </div>
        </div>
      </div>
    </div>

    {/* Company logos */}
    <div className="testimonial-logos">
      <img src={companyLogos} alt="Our client company logos" />
    </div>
  </div>
</section>


<Footer/>
</>
  );
}

export default PricingBanner;