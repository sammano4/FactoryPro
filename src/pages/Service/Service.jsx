import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

import "./Service.css";

import serviceBanner from "../../assets/backgrounds/factory-interior-banner.jpg";
import toplaxLogo from "../../assets/logos/toplax-brand-logo.png";
import phoneIcon from "../../assets/icons/phone-icon.png";
import emailIcon from "../../assets/icons/email-outline-icon.png";
import gearBackground from "../../assets/backgrounds/service-help-background.png";

import roboticImage from "../../assets/images/services/robotic-manufacturing.jpg";
import volcanoIcon from "../../assets/icons/product-development-icon.png";
import factoryIcon from "../../assets/icons/process-engineering-icon.png";
import machineIcon from "../../assets/icons/quality-control-icon.png";
import industryIcon from "../../assets/icons/automation-industry-icon.png";

import tickIcon from "../../assets/icons/check-icon.png";
import manufacturing2 from "../../assets/images/services/automated-manufacturing-process.jpg";
import manufacturing3 from "../../assets/images/services/precision-industrial-machinery.jpg";

import faqArrow from "../../assets/icons/faq-chevron.png";

function Service() {
  const services = [
    "Custom Manufacturing Solution",
    "Industrial Automation And Robotics",
    "Product Design And Prototyping",
    "Equipment Maintenance Support",
    "Research And Development",
  ];

  const features = [
    { icon: volcanoIcon, title: "Enhanced Efficiency" },
    { icon: factoryIcon, title: "Enhanced Efficiency" },
    { icon: machineIcon, title: "Enhanced Efficiency" },
    { icon: industryIcon, title: "Enhanced Efficiency" },
  ];

  return (
    <>
      {/* SERVICE BANNER */}
      <section className="service-page">
        <div
          className="service-banner"
          style={{
            backgroundImage: `url(${serviceBanner})`,
          }}
        >
          <div className="service-banner-container">
            <h1 className="service-banner-title">
              Custom Manufacturing <strong>Solution</strong>
            </h1>

            <div className="service-breadcrumb">
              <span>Home</span>
              <span className="service-dot">•</span>
              <span>Services</span>
              <span className="service-dot">•</span>
              <span className="service-current">
                Custom Manufacturing Solution
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE CONTENT LAYOUT */}
      <section className="service-content-layout">
        {/* LEFT SIDE */}
        <aside className="service-sidebar">
          {/* SERVICES CATEGORY */}
          <div className="service-category-card">
            <div className="service-category-heading">
              Services Category
            </div>

            <div className="service-category-list">
              {services.map((service, index) => (
                <Link
                  to="/contact"
                  className="service-category-item"
                  key={index}
                >
                  <span>{service}</span>
                  <span className="service-category-arrow">↗</span>
                </Link>
              ))}
            </div>
          </div>

          {/* TOPLAX HELP CARD */}
          <div
            className="service-help-card"
            style={{
              backgroundImage: `linear-gradient(rgba(20,20,20,0.58), rgba(20,20,20,0.58)), url(${gearBackground})`,
            }}
          >
            <img
              src={toplaxLogo}
              alt="Toplax"
              className="service-help-logo"
            />

            <h2>Need help!</h2>

            <p className="service-help-description">
              Got questions or need assistance with
              your industry needs?
            </p>

            <a
              href="tel:+1840841256"
              className="service-help-contact"
            >
              <img src={phoneIcon} alt="" />
              <span>+1 840 841 256</span>
            </a>

            <a
              href="mailto:info@domain.com"
              className="service-help-contact"
            >
              <img src={emailIcon} alt="" />
              <span>info@domain.com</span>
            </a>
          </div>
        </aside>

        {/* RIGHT SIDE */}
        <div className="service-main-content">
          {/* ROBOT IMAGE */}
          <img
            className="robotic-image"
            src={roboticImage}
            alt="Industrial robotics working in a factory"
          />

          {/* DESCRIPTION */}
          <div className="service-description">
            <p>
              Our business coaching services are designed to help
              entrepreneurs and professionals unlock their full potential,
              overcome challenges, and achieve sustainable growth. We provide
              tailored strategies and expert insights to improve leadership
              skills, enhance team performance, and streamline business
              operations. Whether you’re launching a startup or scaling an
              established business, our coaching empowers you to make informed
              decisions, set clear goals, and drive meaningful results. With a
              focus on both personal development and business success, we guide
              you toward building a thriving, purpose-driven enterprise.
            </p>

            <p>
              Through expert guidance, we focus on refining your vision,
              enhancing operations, and unlocking new opportunities for growth.
              With a collaborative approach, we empower you to make confident
              decisions and build a sustainable, thriving business.
            </p>
          </div>

          {/* WHY CHOOSE ROBOTICS SERVICES */}
          <section className="robotics-choose" id="robotics">
            <h2>
              Why choose <strong>robotics services</strong>
            </h2>

            <p className="robotics-intro">
              Through expert guidance, we focus on refining your vision,
              enhancing operations, and unlocking new opportunities for growth.
              With a collaborative approach, we empower you to make confident
              decisions and build a sustainable, thriving business.
            </p>

            {/* ROBOTICS FEATURES */}
            <div className="robotics-features">
              {features.map((feature, index) => (
                <div className="robotics-feature" key={index}>
                  <img src={feature.icon} alt="" />

                  <h3>{feature.title}</h3>

                  <p>
                    Robotics streamline complex tasks, reducing production
                    time and minimizing downtime, which leads to higher output
                    and faster delivery.
                  </p>
                </div>
              ))}
            </div>
          </section>
        
      
{/* PLANNING & STRATEGY SECTION */}
<section className="planning-section">
  <h2 className="planning-title">
    Planning & <strong>strategy</strong>
  </h2>

  <p className="planning-description">
    Our Industrial Automation and Robotics planning and strategy services
    focus on designing tailored automation solutions that align with your
    business goals.
  </p>

  <div className="planning-features">
    <div className="planning-feature">
      <img src={tickIcon} alt="" />
      <span>Needs Assessment</span>
    </div>

    <div className="planning-feature">
      <img src={tickIcon} alt="" />
      <span>Timeline and Milestones</span>
    </div>

    <div className="planning-feature">
      <img src={tickIcon} alt="" />
      <span>Feasibility and ROI</span>
    </div>

    <div className="planning-feature">
      <img src={tickIcon} alt="" />
      <span>Technology Selection</span>
    </div>

    <div className="planning-feature">
      <img src={tickIcon} alt="" />
      <span>Process Optimization</span>
    </div>

    <div className="planning-feature">
      <img src={tickIcon} alt="" />
      <span>Scalability Planning</span>
    </div>
  </div>

  <div className="planning-images">
    <img
      src={manufacturing2}
      alt="Industrial robot welding metal"
      className="planning-image"
    />

    <img
      src={manufacturing3}
      alt="Automated robotic manufacturing"
      className="planning-image"
    />
  </div>
</section>


{/* FAQ SECTION */}
<section className="service-faq">
  <h2 className="service-faq-title">
    Frequently asked <strong>questions</strong>
  </h2>

  <div className="faq-list">
    <details className="faq-item">
      <summary>
        <span>What industries do you serve?</span>
        <img src={faqArrow} alt="" className="faq-arrow-icon" />
      </summary>
      <p>
        We serve a wide range of industries with manufacturing,
        automation, robotics, and customized industrial solutions.
      </p>
    </details>

    <details className="faq-item faq-item-active" open>
      <summary>
        <span>How can your robotics services benefit my business?</span>
        <img src={faqArrow} alt="" className="faq-arrow-icon" />
      </summary>
      <p>
        Our robotics services help improve production efficiency,
        reduce manual work, minimize downtime, and support consistent
        product quality.
      </p>
    </details>

    <details className="faq-item">
      <summary>
        <span>Can you provide customized manufacturing solutions?</span>
        <img src={faqArrow} alt="" className="faq-arrow-icon" />
      </summary>
      <p>
        Yes, we tailor our manufacturing and automation solutions
        according to your requirements and business goals.
      </p>
    </details>

    <details className="faq-item">
      <summary>
        <span>Do you provide maintenance and technical support?</span>
        <img src={faqArrow} alt="" className="faq-arrow-icon" />
      </summary>
      <p>
        We provide maintenance and technical support to help keep
        industrial equipment and automated systems running smoothly.
      </p>
    </details>
  </div>
</section>



    </div>
  </section>

  <Footer/>

    

    </>
  );
}

export default Service;
