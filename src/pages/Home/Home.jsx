import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

import "./Home.css";

import heroImage from "../../assets/images/hero/factory-hero-technician.jpg";

import heroButton from "../../assets/images/hero/hero-explore-button.png";


/*import tickIcon from "../../assets/icons/check-icon.png";
import aboutSmallImage from "../../assets/images/about/factory-team-engineers.jpg";
import aboutMainImage from "../../assets/images/about/industrial-quality-inspector.jpg";
import starIcon from "../../assets/icons/star-rating-icon.png";*/

import factoryImage from "../../assets/images/about/factory-team-engineers.jpg";
import workerImage from "../../assets/images/about/industrial-quality-inspector.jpg";
import headingIcon from "../../assets/icons/section-label-icon.png";
import tickIcon from "../../assets/icons/check-icon.png";
import starIcon from "../../assets/icons/star-rating-icon.png";






import arrowIcon from "../../assets/icons/arrow-up-right-outline.png";
import aboutUsIcon from "../../assets/icons/section-label-icon.png";
import serviceImage from "../../assets/backgrounds/industrial-service-background.jpg";
import serviceIcon1 from "../../assets/icons/factory-automation-icon.png";
import serviceIcon2 from "../../assets/icons/industrial-building-icon.png";
import serviceIcon3 from "../../assets/icons/manufacturing-equipment-icon.png";
import serviceIcon4 from "../../assets/icons/industrial-process-icon.png";
import containerImage from "../../assets/images/about/industrial-welding-team.jpg";
import containerImage1 from "../../assets/images/projects/robotic-manufacturing-cell.jpg";
import containerImage2 from "../../assets/images/about/industrial-production-line.jpg";
import containerImage3 from "../../assets/images/team/team-member-portrait-female.jpg";
import containerImage4 from "../../assets/images/team/team-member-portrait-male.jpg";
import containerImage5 from "../../assets/images/team/team-member-portrait-female-2.jpg";

import whatWeDoImage from "../../assets/backgrounds/industrial-solutions-background.jpg";
import contactNowIcon from "../../assets/icons/contact-call-to-action-arrow.png";
import automationIcon from "../../assets/icons/automation-industry-icon.png";
import qualityIcon from "../../assets/icons/quality-control-icon.png";
import processIcon from "../../assets/icons/process-engineering-icon.png";
import developmentIcon from "../../assets/icons/product-development-icon.png";


import articleImage1 from "../../assets/images/projects/total-quality-management.jpg";
import articleImage2 from "../../assets/images/projects/advanced-materials-research.jpg";
import articleImage3 from "../../assets/images/projects/workplace-safety-initiative.jpg";
import articleImage4 from "../../assets/images/projects/robotic-process-automation.jpg"

import processMainImage from "../../assets/images/process/precision-machining-process.jpg";


// PRICING SECTION IMAGES
import pricingImage from "../../assets/images/pricing/pricing-decoration-stack.png";
import pricingIcon1 from "../../assets/images/pricing/pricing-feature-quality.png";
import pricingIcon2 from "../../assets/images/pricing/pricing-feature-automation.png";
import pricingIcon3 from "../../assets/images/pricing/pricing-feature-support.png";
import pricingIcon4 from "../../assets/images/pricing/pricing-feature-reports.png";
import pricingIcon5 from "../../assets/images/pricing/pricing-feature-technical.png";

import clientImage from "../../assets/images/testimonials/industrial-engineer-testimonial.jpg";
import clientProfile from "../../assets/images/testimonials/client-profile-brooklyn.jpg";
import companyLogos from "../../assets/images/clients/client-logo-strip.png";

import arrowRight from "../../assets/icons/arrow-right-orange.png";
import arrowLeft from "../../assets/icons/arrow-left-orange.png";

import blogImage1 from "../../assets/images/blog/sustainable-production-feature.jpg";
import blogImage2 from "../../assets/images/blog/robotics-workflow-feature.jpg";
import blogArrow from "../../assets/icons/blog-read-more-arrow.png";

import factoryLogo from "../../assets/logos/factorypro-logo.png";
import pinterestIcon from "../../assets/icons/pinterest-icon.png";
import facebookIcon from "../../assets/icons/facebook-icon.png";
import instagramIcon from "../../assets/icons/instagram-icon.png";
import contactArrow from "../../assets/icons/contact-call-to-action-arrow.png";


function Home() {
  return (
    <>
      <section
        className="home-hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>
            Excellence innovating
            <br />
            <strong>industry for today</strong>
          </h1>

          <p>
            At the heart of our operations is a commitment to delivering
            superior products through cutting-edge technology and innovative
            processes.
          </p>

        
          <Link to="/services" className="hero-button">
             <img src={heroButton} alt="Explore More" />
          </Link>
   
       
        </div>

        <div className="hero-features">
          <div className="feature-item">
            <img src={tickIcon} alt="" />
            <span>Advanced Manufacturing Solutions</span>
          </div>

          <div className="feature-item">
            <img src={tickIcon} alt="" />
            <span>Quality Assurance Systems</span>
          </div>

          <div className="feature-item">
            <img src={tickIcon} alt="" />
            <span>State-of-the-art Technology</span>
          </div>
        </div>
      </section>


                 { /* ABOUT US SECTION 
      <section className="about-section">
        <div className="about-container">

           LEFT IMAGES 
          <div className="about-images">
            <img
              src={aboutSmallImage}
              alt="Industrial robotic arm"
              className="about-small-image"
            />

            <div className="experience-badge">
              <h3>
                25<span>+</span>
              </h3>

              <p>
                Year Of
                <br />
                Experience
              </p>
            </div>

            <img
              src={aboutMainImage}
              alt="Industrial engineer"
              className="about-main-image"
            />
          </div>

          
          <div className="about-content">
            <div className="about-subtitle">
            <img src={aboutUsIcon} alt="" className="about-subtitle-icon" />
            <span>ABOUT US</span>
          </div>
            <h2>
              Building quality through
              <br />
              <strong>industrial innovation</strong>
            </h2>

            <p className="about-description">
              At the heart of our operations is a commitment to delivering
              superior products through cutting-edge technology and innovative
              processes.
            </p>

            <ul className="about-list">
              <li>
                <img src={tickIcon} alt="" />
                <span>Sustainable Manufacturing</span>
              </li>

              <li>
                <img src={tickIcon} alt="" />
                <span>Advanced Automation</span>
              </li>

              <li>
                <img src={tickIcon} alt="" />
                <span>Efficient Production Processes</span>
              </li>

              <li>
                <img src={tickIcon} alt="" />
                <span>Reliable Delivery Services</span>
              </li>
            </ul>

            <Link to="/about" className="about-button">
              <span>Learn More</span>

              <span className="about-button-arrow">
                <img src={arrowIcon} alt="" />
              </span>
            </Link>
          </div>

          
          <div className="about-rating-card">
            <div className="about-rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <img key={star} src={starIcon} alt="" />
              ))}
            </div>

            <p>15.5K Genuine Rating</p>
          </div>

        </div>
      </section> */}



      
      <section className="about-intro">
            <div className="about-intro-container">
      
              {/* LEFT SIDE */}
              <div className="about-images">
                <img
                  src={factoryImage}
                  alt="Factory robot"
                  className="about-factory-image"
                />
      
                <div className="experience-content">
                  <h2>25+</h2>
                  <p>
                    Year Of
                    <br />
                    Experience
                  </p>
                </div>
      
                <img
                  src={workerImage}
                  alt="Industrial worker"
                  className="about-worker-image"
                />
              </div>
      
              {/* RIGHT SIDE */}
              <div className="about-content">
                <div className="about-label">
                  <img src={headingIcon} alt="" />
                  <span>ABOUT US</span>
                </div>
      
                <h1>
                  Building quality through
                  <br />
                  <strong>industrial innovation</strong>
                </h1>
      
                <p className="about-description">
                  At the heart of our operations is a commitment to
                  delivering superior products through cutting-edge
                  technology and innovative processes.
                </p>
      
                <div className="about-bottom">
                  <div className="about-features">
                    <ul>
                      <li>
                        <img src={tickIcon} alt="" />
                        <span>Sustainable Manufacturing</span>
                      </li>
                      <li>
                        <img src={tickIcon} alt="" />
                        <span>Advanced Automation</span>
                      </li>
                      <li>
                        <img src={tickIcon} alt="" />
                        <span>Efficient Production Processes</span>
                      </li>
                      <li>
                        <img src={tickIcon} alt="" />
                        <span>Reliable Delivery Services</span>
                      </li>
                    </ul>
      
                    <button className="about-contact-button">
                      <span>Contact Us</span>
                      <span className="about-button-arrow">↗</span>
                    </button>
                  </div>
      
                  <div className="about-rating">
                    <div className="about-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <img src={starIcon} alt="" key={star} />
                      ))}
                    </div>
                    <p>15.5K Genuine Rating</p>
                  </div>
                </div>
              </div>
      
            </div>
          </section>




            {/* SERVICES SECTION */}
      <section
        className="services-section"
        style={{ backgroundImage: `url(${serviceImage})` }}
      >
        <div className="services-overlay"></div>

        <div className="services-content">
          <div className="services-heading">
            <div className="services-label">
              <img src={aboutUsIcon} alt="" />
              <span>SERVICES</span>
            </div>

            <h2>
              Comprehensive solutions
              <br />
              <strong>for industrial excellence</strong>
            </h2>
          </div>

          <p className="services-description">
            We provide a wide range of services tailored to meet the unique
            needs of modern industries. From precision manufacturing and
            advanced automation to custom product design and efficient
            logistics.
          </p>
        </div>
        
<div className="services-cards">
  <div className="service-card">
    <img src={serviceIcon4} alt="" className="service-icon" />
    <p>Custom Manufacturing Solution</p>
    <button type="button" aria-label="Explore manufacturing solution">→</button>
  </div>

  <div className="service-card">
    <img src={serviceIcon3} alt="" className="service-icon" />
    <p>Industrial Automation And Robotics</p>
    <button type="button" aria-label="Explore industrial automation">→</button>
  </div>

  <div className="service-card">
    <img src={serviceIcon2} alt="" className="service-icon" />
    <p>Product Design And Prototyping</p>
    <button type="button" aria-label="Explore product design">→</button>
  </div>

  <div className="service-card">
    <img src={serviceIcon1} alt="" className="service-icon" />
    <p>Equipment Maintenance Support</p>
    <button type="button" aria-label="Explore maintenance support">→</button>
  </div>
</div>  
      </section>

      {/* OUR STORY SECTION */}
<section className="our-story-section">
  <div className="story-container">

    <div className="story-top">
      <div className="story-title">
        <div className="story-label">
          <img src={aboutUsIcon} alt="" />
          <span>OUR STORY</span>
        </div>

        <h2>
          Transforming industries
          <br />
          <strong>with innovative efficient</strong>
          <br />
          <strong>solutions</strong>
        </h2>
      </div>

      <div className="story-small-images">
        <img src={containerImage} alt="Industrial production" />
        <img src={containerImage1} alt="Factory technology" />
      </div>
    </div>

    <div className="story-bottom">
      <div className="story-main-image">
        <img src={containerImage2} alt="Industrial manufacturing" />
      </div>

      <div className="story-details">
        <p className="story-description">
          We specialize in revolutionizing industries by delivering
          innovative, efficient solutions that enhance productivity
          and streamline processes. Through advanced technologies,
          precision engineering, and sustainable practices.
        </p>

        <div className="story-divider"></div>

        <div className="story-stats">
          <div className="story-stat">
            <h3>10k+</h3>
            <p>Completed Project</p>
          </div>

          <div className="story-stat">
            <h3>15+</h3>
            <p>Satisfied Customer</p>
          </div>

          <div className="story-stat">
            <h3>10k+</h3>
            <p>Year Of Mastery</p>
          </div>
        </div>

        <div className="story-intro">
          <div className="story-profiles">
            <img src={containerImage3} alt="Team member 1" />
            <img src={containerImage4} alt="Team member 2" />
            <img src={containerImage5} alt="Team member 3" />
          </div>

          <button type="button" className="story-watch-button">
            <span className="story-play-icon">▶</span>
            <span>WATCH INTRO</span>
          </button>
        </div>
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
        <Link to="/contact"> Get Free Quote</Link>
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

{/* OUR WORK SECTION */}
<section className="our-work-section">
  <div className="our-work-container">

    {/* Heading */}
    <div className="our-work-header">
      <div className="our-work-title">
        <span className="our-work-label">
           <img src={aboutUsIcon} alt="" className="our-work-logo" />
              OUR WORK
        </span>

        <h2>
          Our successful project
          <br />
          <strong>initiatives</strong>
        </h2>
      </div>

      <p className="our-work-description">
        Our successful project initiatives showcase our commitment to excellence
        and innovation across various industries.
      </p>
    </div>

    {/* Project Filters */}
    <div className="project-filter">
      <button className="filter-active">All</button>
      <span className="filter-separator">/</span>

      <button>Automation</button>
      <span className="filter-separator">/</span>

      <button>Development</button>
      <span className="filter-separator">/</span>

      <button>Infrastructure</button>
      <span className="filter-separator">/</span>

      <button>Manufacturing</button>
      <span className="filter-separator">/</span>

      <button>
      <span className="sustainability-dot">•</span>
      Sustainability
      </button>
    </div>

    {/* Project Cards */}
    <div className="project-grid">

      {/* Project 1 */}
      <article className="project-card">
        <div className="project-image">
          <img
            src={articleImage1}
            alt="Industrial robotic arm"
          />

          <span className="project-category development-category">
            Development
          </span>
        </div>

        <h3>Total Quality Management Implementation</h3>
      </article>

      {/* Project 2 */}
      <article className="project-card">
        <div className="project-image">
          <img
            src={articleImage2}
            alt="Robotic welding process"
          />

          <span className="project-category automation-category">
            Automation
          </span>
        </div>

        <h3>Advanced Research In Material Science</h3>
      </article>

      {/* Project 3 */}
      <article className="project-card">
        <div className="project-image">
          <img
            src={articleImage3}
            alt="Factory workers and industrial robot"
          />

          <span className="project-category infrastructure-category">
            Infrastructure
          </span>
        </div>

        <h3>Workplace Safety Enhancement Initiative</h3>
      </article>

      {/* Project 4 */}
      <article className="project-card">
        <div className="project-image">
          <img
            src={articleImage4}
            alt="Industrial automation machinery"
          />

          <span className="project-category infrastructure-category">
            Infrastructure
          </span>
        </div>

        <h3>Robotic Process Automation Deployment</h3>
      </article>

    </div>
  </div>
</section>

{/* OUR PROCESS SECTION */}
<section className="our-process-section">
  <div className="our-process-container">

    {/* HEADING */}
    <div className="our-process-header">
      <div className="our-process-title">
        <div className="our-process-label">
          <img src={aboutUsIcon} alt="Our Process" />
          <span>OUR PROCESS</span>
        </div>

        <h2>
          Streamlined processes <strong>for</strong>
          <br />
          <strong>optimal efficiency</strong>
        </h2>
      </div>

      <p className="our-process-description">
        Our process is designed to maximize efficiency and quality at every
        stage of production. By integrating advanced technologies and best
        practices, we ensure seamless workflows.
      </p>
    </div>

    {/* IMAGE AND PROCESS STEPS */}
    <div className="our-process-content">
      <div className="our-process-image">
        <img src={processMainImage} alt="Industrial metal machining process" />
      </div>

      <div className="our-process-steps">

        <div className="our-process-step">
          <span className="process-number">01</span>
          <div className="process-step-text">
            <h3>Understanding Your Needs</h3>
            <p>
              We begin by thoroughly assessing your requirements and
              objectives to develop a tailored approach.
            </p>
          </div>
        </div>

        <div className="our-process-step process-step-active">
          <span className="process-number">02</span>
          <div className="process-step-text">
            <h3>Design and Planning</h3>
            <p>
              Our team collaborates to create detailed project plans,
              ensuring all aspects of the process.
            </p>
          </div>
        </div>

        <div className="our-process-step">
          <span className="process-number">03</span>
          <div className="process-step-text">
            <h3>Implementation</h3>
            <p>
              Utilizing advanced technologies and skilled personnel,
              we execute the project.
            </p>
          </div>
        </div>

      </div>
    </div>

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

      {/* CARD 2 — WHITE GEAR ON ORANGE */}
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

      {/* CARD 3 — CIRCLE DECORATION */}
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

{/* LATEST BLOG SECTION */}
<section className="latest-blog-section">
  <div className="latest-blog-container">

    <div className="latest-blog-heading">
      <div className="latest-blog-title">
        <span className="latest-blog-label">
          <img src={aboutUsIcon} alt="" />
          LATEST BLOG
        </span>

        <h2>
          Insights from our
          <br />
          <strong>latest blogs</strong>
        </h2>
      </div>

      <p>
        Stay updated with the latest trends, innovations, and expert
        insights in the manufacturing and industrial sectors
      </p>
    </div>

    <div className="latest-blog-cards">

      <article className="latest-blog-card">
        <img
          className="latest-blog-image"
          src={blogImage1}
          alt="Industrial workers reducing manufacturing waste"
        />

        <div className="latest-blog-card-bottom">
          <h3>
            Sustainable Practices Reducing Waste in Industrial Production
          </h3>

          <button className="latest-blog-arrow" aria-label="Read blog">
            <img src={blogArrow} alt="" />
          </button>
        </div>
      </article>

      <article className="latest-blog-card">
        <img
          className="latest-blog-image"
          src={blogImage2}
          alt="Robotic arms in an industrial production line"
        />

        <div className="latest-blog-card-bottom">
          <h3>
            Advanced Robotics Revolutionizing Industrial Workflows
          </h3>

          <button className="latest-blog-arrow" aria-label="Read blog">
            <img src={blogArrow} alt="" />
          </button>
        </div>
      </article>

    </div>
  </div>
</section>



{/*<footer className="site-footer">
  <div className="footer-container">
    <div className="footer-cta">
      <div>
        <h2>Ready to work with us?</h2>
        <p>
          Join us to experience cutting-edge industrial solutions
          that drive innovation, lasting success.
        </p>
      </div>

      <img
        className="footer-contact-arrow"
        src={contactArrow}
        alt="Contact us"
      />
    </div>

    <div className="footer-divider"></div>

    <div className="footer-main">
      <div className="footer-brand">
        <img
          className="footer-logo"
          src={factoryLogo}
          alt="FactoryPro"
        />

        <p>
          We are committed to providing
          <br />
          personalized industrial solutions.
        </p>

        <div className="footer-socials">
          <a href="#" aria-label="Pinterest">
            <img src={pinterestIcon} alt="" />
          </a>
          <a href="#" aria-label="Facebook">
            <img src={facebookIcon} alt="" />
          </a>
          <a href="#" aria-label="Instagram">
            <img src={instagramIcon} alt="" />
          </a>
        </div>
      </div>

      <div className="footer-column">
        <h3>Quick Links</h3>
        <a href="#home">Home</a>
        <a href="#about">About Us</a>
        <a href="#blog">Blog</a>
        <a href="#services">Services</a>
      </div>

      <div className="footer-column">
        <h3>Security</h3>
        <a href="#terms">Term &amp; Condition</a>
        <a href="#privacy">Privacy Policy</a>
        <a href="#help">Help</a>
        <a href="#contact">Contact Us</a>
      </div>

      <div className="footer-column footer-contact">
        <h3>Contact</h3>
        <a href="tel:+91123654789">+91 123654789</a>
        <a href="mailto:info@domainname.com">
          info@domainname.com
        </a>
        <p>520, West Valley, Amin and minim</p>
      </div>
    </div>

    <div className="footer-divider footer-bottom-divider"></div>

    <p className="footer-copyright">
      Copyright © 2024 All Rights Reserved.
    </p>
  </div>
</footer>*/}



<Footer/>





</>
);
}

export default Home;


