import React from "react";
import "./About.css";
import Footer from "../../components/Footer/Footer";

import aboutBanner from "../../assets/backgrounds/factory-interior-banner.jpg";

import factoryImage from "../../assets/images/about/factory-team-engineers.jpg";
import workerImage from "../../assets/images/about/industrial-quality-inspector.jpg";
import headingIcon from "../../assets/icons/section-label-icon.png";
import tickIcon from "../../assets/icons/check-icon.png";
import starIcon from "../../assets/icons/star-rating-icon.png";


import approachBg from "../../assets/backgrounds/industrial-service-background.jpg";
import missionImage from "../../assets/images/about/robotic-welding-mission.jpg";
import missionIcon from "../../assets/icons/diamond-3.png";
import visionIcon from "../../assets/icons/diamond-2.png";
import valueIcon from "../../assets/icons/diamond.png";

import historyImage from "../../assets/images/about/industrial-company-history-team.jpg";



import whatWeDoImage from "../../assets/backgrounds/industrial-solutions-background.jpg";
import contactNowIcon from "../../assets/icons/contact-call-to-action-arrow.png";
import automationIcon from "../../assets/icons/automation-industry-icon.png";
import qualityIcon from "../../assets/icons/quality-control-icon.png";
import processIcon from "../../assets/icons/process-engineering-icon.png";
import developmentIcon from "../../assets/icons/product-development-icon.png";
import featuresImage from "../../assets/images/about/industrial-workshop-feature.jpg";

import processImage from "../../assets/images/process/precision-machining-process.jpg";


import team1 from "../../assets/images/team/team-member-ronald-richards.jpg";
import team2 from "../../assets/images/team/team-member-brooklyn-simmons.jpg";
import team3 from "../../assets/images/team/team-member-cameron-williamson.jpg";
import team4 from "../../assets/images/team/team-member-darlene-robertson.jpg";

import clientImage from "../../assets/images/testimonials/industrial-engineer-testimonial.jpg";
import clientProfile from "../../assets/images/testimonials/client-profile-brooklyn.jpg";
import companyLogos from "../../assets/images/clients/client-logo-strip.png";
import arrowRight from "../../assets/icons/arrow-right-orange.png";
import arrowLeft from "../../assets/icons/arrow-left-orange.png";

import faqImage from "../../assets/images/contact/industrial-city-faq.jpg";
import phoneIcon from "../../assets/icons/phone-icon.png";
import emailIcon from "../../assets/icons/email-outline-icon.png";
import faqArrow from "../../assets/icons/faq-chevron.png";



function About() {
  return (
  <>
    <section
      className="about-banner"
      style={{ backgroundImage: `url("${aboutBanner}")` }}
    >
      <div className="about-banner-overlay"></div>

      <div className="about-banner-content">
        <h1>
          About <strong>Us</strong>
        </h1>

        <p>
          <span>Home</span>
          <span className="about-dot">•</span>
          <span className="about-active">About Us</span>
        </p>
      </div>
    </section>


    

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

    
{/* OUR APPROACH SECTION */}
<section className="approach-section">
  <div
    className="approach-background"
    style={{ backgroundImage: `url(${approachBg})` }}
  >
    <div className="approach-overlay"></div>

    <div className="approach-container">
      <div className="approach-heading">
        <div className="approach-label">
          <img src={headingIcon} alt="" />
          <span>OUR APPROACH</span>
        </div>

        <h2>
          Empowering sustainable
          <br />
          <strong>growth in industry</strong>
        </h2>
      </div>

      <p className="approach-description">
        We provide a wide range of services tailored to meet the unique needs of
        modern industries. From precision manufacturing and advanced automation
        to custom product design and efficient logistics.
      </p>
    </div>
  </div>

  <div className="approach-card">
    <div className="approach-tabs">
      <div className="approach-tab active">
        <img src={missionIcon} alt="" />
        <span>Our Mission</span>
      </div>

      <div className="approach-tab">
        <img src={visionIcon} alt="" />
        <span>Our Vision</span>
      </div>

      <div className="approach-tab">
        <img src={valueIcon} alt="" />
        <span>Our Value</span>
      </div>
    </div>

    <div className="approach-content">
      <div className="approach-text">
        <p>
          Our mission is to transform the factory and industry sectors through
          sustainable practices, innovation, and advanced technology, fostering
          growth that benefits both business and the environment.
        </p>

        <ul>
          <li>
            <img src={tickIcon} alt="" />
            <span>Sustainable Manufacturing Practices</span>
          </li>
          <li>
            <img src={tickIcon} alt="" />
            <span>Advanced Technology Integration</span>
          </li>
          <li>
            <img src={tickIcon} alt="" />
            <span>Community and Environmental Responsibility</span>
          </li>
          <li>
            <img src={tickIcon} alt="" />
            <span>Innovation-Driven Growth</span>
          </li>
        </ul>
      </div>

      <div className="approach-image">
        <img src={missionImage} alt="Industrial worker using robotic machinery" />
      </div>
    </div>
  </div>
</section>

{/* OUR HISTORY SECTION */}

<section className="about-history">
  <div className="history-heading">
    <div className="history-label">
      <img src={headingIcon} alt="" />
      <span>OUR HISTORY</span>
    </div>

    <h2>
      Foundation of excellences
      <br />
      <strong>in industry</strong>
    </h2>
  </div>

  <p className="history-description">
    Built on a legacy of quality and innovation, we have established a
    strong foundation in the industrial sector, consistently delivering
    reliable solutions that drive progress and set industry standards.
  </p>

  <div className="history-content">
    <div className="history-timeline">
      {[
        "In 1920 - Planning",
        "In 1922 - Journey Started",
        "In 1925 - Journey Progress",
        "In 1930 - Global Reach",
        "In 1940 - Industry Leadership",
      ].map((item, index) => (
        <div
          className={`timeline-item ${index === 0 ? "active" : ""}`}
          key={item}
        >
          {item}
        </div>
      ))}
    </div>

    <div className="history-details">
      <h3>
        Company <strong>started</strong>
      </h3>

      <p>
        Welcome to Industry, a leading industry innovator with a rich
        history of excellence. With a passion for precision and a
        commitment to quality, we have been empowering industries and
        driving progress.
      </p>

      <ul className="history-highlights">
        {[
          "Quality Control System",
          "Building Quality Industrial",
          "Environmental Responsibility",
          "Building Quality Industrial",
        ].map((item, index) => (
          <li key={`${item}-${index}`}>
            <img src={tickIcon} alt="" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="history-image">
      <img
        src={historyImage}
        alt="Team working on an industrial project"
      />
    </div>
  </div>
</section>


{/* WHAT WE DO SECTION */}
<section className="what-we-do-section">
  <div className="what-we-do-content">

    {/* LEFT CONTENT */}
    <div className="what-we-do-left">

      

      <div className="what-we-do-label">
        <img src={headingIcon} alt="" />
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


{/* CORE STRENGTHS SECTION */}

<section className="core-strengths-section">

  <div className="core-strengths-container">

    {/* HEADING */}

    <div className="core-strengths-heading">

      <div className="core-strengths-label">
        <img src={headingIcon} alt="" />
        <span>OUR KEY FEATURE</span>
      </div>

      <h2>
        Core strengths in
        <br />
        <strong>industrial innovation</strong>
      </h2>

    </div>

    {/* DESCRIPTION */}

    <p className="core-strengths-description">
      Our expertise in industrial innovation combines advanced
      technology, sustainable practices, and a skilled workforce
      to deliver efficient, future-ready solutions that drive
      industry progress
    </p>

    {/* FEATURE BOXES */}

    <div className="core-strengths-grid">

      {/* FEATURE 1 */}

      <div className="core-feature-card">

        <img
          src={automationIcon}
          alt=""
          className="core-feature-icon"
        />

        <h3>Advanced Technology Integration</h3>

        <p>
          We integrate cutting-edge technologies into every aspect
          of our operations, enhancing efficiency, precision, and
          innovation to deliver superior industrial solutions.
        </p>

      </div>

      {/* FEATURE 2 */}

      <div className="core-feature-card">

        <img
          src={qualityIcon}
          alt=""
          className="core-feature-icon"
        />

        <h3>Uncompromising Quality Standards</h3>

        <p>
          We uphold the highest quality standards across all
          processes, ensuring consistency, reliability, and
          excellence in every product and service we deliver.
        </p>

      </div>

      {/* FEATURE 3 */}

      <div className="core-feature-card">

        <img
          src={processIcon}
          alt=""
          className="core-feature-icon"
        />

        <h3>Continuous Innovation and R&amp;D</h3>

        <p>
          We prioritize ongoing research and development to drive
          continuous innovation, staying ahead of industry trends
          and creating advanced solutions that meet evolving
          market demands.
        </p>

      </div>

      {/* FEATURE IMAGE */}

      <div className="core-feature-image">
        <img
          src={featuresImage}
        />
      </div>

    </div>

  </div>

</section>


{/* OUR PROCESS SECTION */}

<section className="process-section">
  <div className="process-container">

    <div className="process-header">
      <div className="process-heading">
        <div className="process-label">
          <img src={headingIcon} alt="" />
          <span>OUR PROCESS</span>
        </div>

        <h2>
          Streamlined processes <strong>for</strong>
          <br />
          <strong>optimal efficiency</strong>
        </h2>
      </div>

      <p className="process-description">
        Our process is designed to maximize efficiency and quality at every
        stage of production. By integrating advanced technologies and best
        practices, we ensure seamless workflows.
      </p>
    </div>

    <div className="process-content">

      <div className="process-image">
        <img src={processImage} alt="Industrial manufacturing process" />
      </div>

      <div className="process-steps">

        <div className="process-step">
          <span className="process-number">01</span>
          <div>
            <h3>Understanding Your Needs</h3>
            <p>
              We begin by thoroughly assessing your requirements and
              objectives to develop a tailored approach.
            </p>
          </div>
        </div>

        <div className="process-step process-step-active">
          <span className="process-number">02</span>
          <div>
            <h3>Design and Planning</h3>
            <p>
              Our team collaborates to create detailed project plans,
              ensuring all aspects of the process.
            </p>
          </div>
        </div>

        <div className="process-step">
          <span className="process-number">03</span>
          <div>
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


{/* OUR TEAM SECTION */}

<section className="team-section">
  <div className="team-container">

    <div className="team-header">
      <div className="team-heading">
        <div className="team-label">
          <img src={headingIcon} alt="" />
          <span>OUR TEAM</span>
        </div>

        <h2>
          Core strengths in
          <br />
          <strong>industrial innovation</strong>
        </h2>
      </div>

      <a href="#team-members" className="team-button">
        <span>All Member</span>
        <span className="team-button-icon">↗</span>
      </a>
    </div>

    <div className="team-grid" id="team-members">

      <div className="team-card">
        <img
          src={team1}
          alt="Ronald Richards"
          className="team-member-image"
        />
        <h3>Ronald Richards</h3>
        <p>Manufacturing Executive</p>
      </div>

      <div className="team-card">
        <img
          src={team2}
          alt="Brooklyn Simmons"
          className="team-member-image"
        />
        <h3>Brooklyn Simmons</h3>
        <p>Industrial Engineer</p>
      </div>

      <div className="team-card">
        <img
          src={team3}
          alt="Cameron Williamson"
          className="team-member-image"
        />
        <h3>Cameron Williamson</h3>
        <p>Production Supervisor</p>
      </div>

      <div className="team-card">
        <img
          src={team4}
          alt="Darlene Robertson"
          className="team-member-image"
        />
        <h3>Darlene Robertson</h3>
        <p>Manufacturing Executive</p>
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
           <img src={headingIcon} alt="" />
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




{/* FAQ SECTION */}
<section className="faq-section">
  <div className="faq-container">

    {/* FAQ HEADER */}
    <div className="faq-header">
      <div>
        <div className="faq-label">
          <img src={headingIcon} alt="" />
          <span>FAQS</span>
        </div>

        <h2>
          Frequently asked
          <br />
          <strong>questions</strong>
        </h2>
      </div>

      <a href="#all-faqs" className="faq-all-button">
        <span>All FAQs</span>
        <span className="faq-arrow">↗</span>
      </a>
    </div>

    {/* FAQ CONTENT */}
    <div className="faq-content">

      {/* LEFT IMAGE */}
      <div className="faq-image">
        <img
          src={faqImage}
          alt="Industrial factory"
          className="faq-main-image"
        />

        {/* CONTACT DETAILS */}
        <div className="faq-contact">
          <div className="faq-contact-item">
            <img src={phoneIcon} alt="Phone" />
            <span>+91 1236547890</span>
          </div>

          <div className="faq-contact-item">
            <img src={emailIcon} alt="Email" />
            <span>info@domainname.com</span>
          </div>
        </div>
      </div>

      {/* RIGHT FAQ LIST */}
      <div className="faq-list">

        <details className="faq-item">
          <summary>
            <span>What industries do you serve?</span>
            <img src={faqArrow} alt="" className="faq-arrow" />
          </summary>
          <p>
            We serve a wide range of industries with reliable
            manufacturing and industrial solutions.
          </p>
        </details>

        <details className="faq-item" open>
          <summary>
            <span>How do you ensure product quality?</span>
            <img src={faqArrow} alt="" className="faq-arrow" />
          </summary>
          <p>
            We implement rigorous quality control measures at every
            stage of production, ensuring consistency and high standards.
          </p>
        </details>

        <details className="faq-item">
          <summary>
            <span>What sustainability practices do you follow?</span>
            <img src={faqArrow} alt="" className="faq-arrow" />
          </summary>
          <p>
            We focus on sustainable manufacturing and responsible
            use of resources.
          </p>
        </details>

        <details className="faq-item">
          <summary>
            <span>Do you offer customized solutions?</span>
            <img src={faqArrow} alt="" className="faq-arrow" />
          </summary>
          <p>
            Yes, we provide solutions tailored to each client's needs.
          </p>
        </details>

        <details className="faq-item">
          <summary>
            <span>How do you handle safety in the workplace?</span>
            <img src={faqArrow} alt="" className="faq-arrow" />
          </summary>
          <p>
            We follow safety procedures to maintain a safe working
            environment.
          </p>
        </details>

      </div>
    </div>
  </div>
</section>


<Footer />

    </>
  );
}

export default About;


