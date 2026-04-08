import React from "react";
import { motion } from "framer-motion";
import blog1 from "../../assets/images/about-panth.jpg";
import blog2 from "../../assets/images/about-panth.jpg";
import blog3 from "../../assets/images/about-panth.jpg";

const blogs = [
  {
    id: 1,
    image: blog1,
    date: "March 10, 2026",
    title: "Experience the Serenity of Shantiniketan",
    desc: "Discover the peaceful charm of Shantiniketan with its rich culture, nature, and relaxing stay experience.",
  },
  {
    id: 2,
    image: blog2,
    date: "March 18, 2026",
    title: "Explore the Beauty of Dooars",
    desc: "Plan your perfect getaway to Dooars and enjoy lush greenery, wildlife, and scenic landscapes.",
  },
  {
    id: 3,
    image: blog3,
    date: "March 25, 2026",
    title: "Top Reasons to Stay at Panthashala",
    desc: "From comfort to hospitality, here’s why Panthashala is the ideal choice for your next vacation.",
  },
];

const BlogSection = () => {
  return (
    <section className="blog-wrapper py-23 bg-white">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-3">
            Latest Blogs
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-sm">
            Stay updated with travel tips, destination guides, and stories from Panthashala.
          </p>
        </motion.div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              className="blog-card bg-white rounded-2xl overflow-hidden shadow-sm group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: false }}
            >

              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-xs text-green-700 mb-2">{blog.date}</p>

                <h3 className="text-lg font-semibold mb-2 group-hover:text-green-700 transition">
                  {blog.title}
                </h3>

                <p className="text-sm text-gray-600 mb-4">
                  {blog.desc}
                </p>

                <button className="text-green-700 text-sm font-medium hover:underline cursor-pointer">
                  Read More →
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BlogSection;