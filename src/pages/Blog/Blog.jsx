import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

import "./Blog.css";
import blogBanner from "../../assets/backgrounds/factory-interior-banner.jpg";



import blogImage1 from "../../assets/images/blog/sustainable-industrial-team.jpg";
import blogImage2 from "../../assets/images/blog/automated-robotics-production-line.jpg";
import blogImage3 from "../../assets/images/projects/advanced-materials-research.jpg";
import blogImage4 from "../../assets/images/projects/robotic-process-automation.jpg";
import blogImage5 from "../../assets/images/services/automated-manufacturing-process.jpg";
import blogImage6 from "../../assets/images/services/precision-industrial-machinery.jpg";



function Blog() {
  return (
    <>
    <section
      className="blog-banner"
      style={{ backgroundImage: `url(${blogBanner})` }}
    >
      <div className="blog-banner-overlay">
        <div className="blog-banner-container">

          

          {/* Banner Heading */}
          <div className="blog-banner-content">
            <h1>Latest Post</h1>

            <div className="blog-breadcrumb">
              <span>Home</span>
              <span className="blog-breadcrumb-dot">•</span>
              <span>Blog</span>
            </div>
          </div>

        </div>
      </div>
    </section>


   
{/* Blog Posts Section */}
<section className="blog-posts-section">
  <div className="blog-posts-container">

    {/* Blog Card 1 */}
    <div className="blog-post-card">
      <img src={blogImage1} alt="Industrial Production" />
      <h2>
        Sustainable Practices Reducing Waste in Industrial Production
      </h2>
      <Link to="/blog/1" className="blog-read-more">
        Read More <span>↗</span>
      </Link>
    </div>

    {/* Blog Card 2 */}
    <div className="blog-post-card">
      <img src={blogImage2} alt="Industrial Robotics" />
      <h2>
        Advanced Robotics Revolutionizing Industrial Workflows
      </h2>
      <Link to="/blog/2" className="blog-read-more">
        Read More <span>↗</span>
      </Link>
    </div>

    <div className="blog-post-card">
  <img src={blogImage3} alt="Advanced materials research in a factory" loading="lazy" />

  <h2>
    Top Benefits of the Robotics in Manufacturing
  </h2>

  <Link to="/blog/3" className="blog-read-more">
    Read More <span>↗</span>
  </Link>
</div>

    {/* Blog Card 4 */}
    <div className="blog-post-card">
      <img src={blogImage4} alt="Robotic process automation" loading="lazy" />
      <h2>
        Leveraging Data Analytics for Smarter Production
      </h2>
      <Link to="/blog/4" className="blog-read-more">
        Read More <span>↗</span>
      </Link>
    </div>

    {/* Blog Card 5 */}
    <div className="blog-post-card">
      <img src={blogImage5} alt="Automated manufacturing process" loading="lazy" />
      <h2>
        Reducing Operational Costs Through Automation
      </h2>
      <Link to="/blog/5" className="blog-read-more">
        Read More <span>↗</span>
      </Link>
    </div>

    {/* Blog Card 6 */}
    <div className="blog-post-card">
      <img src={blogImage6} alt="Precision industrial machinery" loading="lazy" />
      <h2>
        The Advantages of Customized Manufacturing Solutions
      </h2>
      <Link to="/blog/6" className="blog-read-more">
        Read More <span>↗</span>
      </Link>
    </div>

  </div>
</section>


<Footer />

    </>
  );
}

export default Blog;