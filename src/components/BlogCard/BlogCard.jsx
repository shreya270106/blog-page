function BlogCard({ image, title, description }) {
  return (
    <div className="blog-card">
      <img src={image} alt={title} />

      <div className="blog-card-content">
        <h3>{title}</h3>

        <p>{description}</p>

        <button>Read Blog</button>
      </div>
    </div>
  );
}

export default BlogCard;