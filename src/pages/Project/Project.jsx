import { useMemo, useState } from "react";
import Footer from "../../components/Footer/Footer";

import "./Project.css";
import projectBanner from "../../assets/backgrounds/factory-interior-banner.jpg";



import articleImage from "../../assets/images/projects/total-quality-management.jpg";
import articleImage1 from "../../assets/images/projects/advanced-materials-research.jpg";
import articleImage2 from "../../assets/images/projects/workplace-safety-initiative.jpg";
import articleImage3 from "../../assets/images/projects/robotic-process-automation.jpg";
import articleImage4 from "../../assets/images/projects/robotic-manufacturing-cell.jpg";
import articleImage5 from "../../assets/images/about/industrial-production-line.jpg";


function ProjectBanner() {
  const [activeCategory, setActiveCategory] = useState("All");
  const projects = useMemo(() => [
    { title: "Total Quality Management Implementation", category: "Development", image: articleImage, alt: "Robotic arm on a precision manufacturing line" },
    { title: "Advanced Research In Material Science", category: "Automation", image: articleImage1, alt: "Engineers working with industrial robotic equipment" },
    { title: "Workplace Safety Enhancement Initiative", category: "Infrastructure", image: articleImage2, alt: "Factory technicians working safely beside machinery" },
    { title: "Robotic Process Automation Deployment", category: "Infrastructure", image: articleImage3, alt: "Industrial robot automating a production process" },
    { title: "Energy-Efficient Manufacturing Systems", category: "Sustainability", image: articleImage4, alt: "Automated robotic manufacturing cell" },
    { title: "Redesigning Factory Layouts For Efficiency", category: "Manufacturing", image: articleImage5, alt: "Modern industrial production line" },
  ], []);
  const categories = ["All", "Automation", "Development", "Infrastructure", "Manufacturing", "Sustainability"];
  const visibleProjects = activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory);

  return (
    <>
    <section
      className="project-banner"
      style={{ backgroundImage: `url(${projectBanner})` }}
    >
      <div className="project-banner-overlay">
        <div className="project-banner-container">
          <div className="project-banner-content">
            <h1>Our Project</h1>

            <div className="project-breadcrumb">
              <span>Home</span>
              <span className="project-breadcrumb-dot">•</span>
              <span>Projects</span>
            </div>
          </div>
        </div>
      </div>
    </section>


    
{/* Project Gallery Section */}
<section className="project-gallery-section">
  <div className="project-gallery-container">

    {/* Interactive project category filter */}
    <div className="project-filter" role="group" aria-label="Filter projects by category">
      {categories.map((category, index) => (
        <span className="project-filter-option" key={category}>
          {index > 0 && <span aria-hidden="true">/</span>}
          <button
            type="button"
            className={activeCategory === category ? "active" : ""}
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        </span>
      ))}
    </div>

    <div className="project-gallery-grid">
      {visibleProjects.map((project) => (
        <article className="project-gallery-card" key={project.title}>
          <div className="project-gallery-image">
            <img src={project.image} alt={project.alt} loading="lazy" />
            <span className="project-category">{project.category}</span>
          </div>
          <h2>{project.title}</h2>
        </article>
      ))}
    </div>
  </div>
</section>

<Footer/>
    </>
  );
}

export default ProjectBanner;
