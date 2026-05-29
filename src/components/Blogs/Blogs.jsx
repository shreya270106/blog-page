import "./Blogs.css";
import BlogCard from "../BlogCard/BlogCard";

function Blogs() {
  const blogs = [
    {
      image: "/blog1.jpg",
      title: "Choosing the Right Property",
      description:
        "Understand what truly matters before making a real estate investment decision."
    },
    {
      image: "/blog2.jpg",
      title: "Location vs Price",
      description:
        "Find the right balance between budget and long-term property value."
    },
    {
      image: "/blog3.jpg",
      title: "Smart Investment Tips",
      description:
        "Key insights every buyer should know before investing."
    },
    {
      image: "/blog1.jpg",
      title: "Choosing the Right Property",
      description:
        "Understand what truly matters before making a real estate investment decision."
    },
    {
      image: "/blog2.jpg",
      title: "Location vs Price",
      description:
        "Find the right balance between budget and long-term property value."
    },
    {
      image: "/blog3.jpg",
      title: "Smart Investment Tips",
      description:
        "Key insights every buyer should know before investing."
    }
  ];

  return (
    <section className="blogs">
      <h2>Our Blogs</h2>

      <p className="blogs-subtitle">
        We don't just build properties we build confidence.
      </p>

      <div className="blogs-grid">
        {blogs.map((blog, index) => (
          <BlogCard
            key={index}
            image={blog.image}
            title={blog.title}
            description={blog.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Blogs;