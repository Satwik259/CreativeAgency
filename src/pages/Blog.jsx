import { useState, useMemo } from "react";
import { Link } from "react-router-dom";

const blogPosts = [
  {
    id: 1,
    title: "How SEO Can Transform Your Business",
    desc: "Discover how optimizing for search engines can bring in more traffic and conversions.",
    category: "seo",
    date: "2025-06-10",
  },
  {
    id: 2,
    title: "Content is Still King in 2025",
    desc: "Great content continues to be the cornerstone of online marketing strategies.",
    category: "content",
    date: "2025-05-22",
  },
  {
    id: 3,
    title: "Top 5 Social Media Trends This Year",
    desc: "Stay ahead with these hot trends shaping social media engagement and reach.",
    category: "social",
    date: "2025-06-01",
  },
  {
    id: 4,
    title: "Building Modern Websites That Convert",
    desc: "Learn about UX/UI strategies that lead to higher engagement and conversions.",
    category: "web",
    date: "2025-06-15",
  },


  {
    id: 5,
    title: "Technical SEO Checklist for 2025",
    desc: "A complete checklist to improve site speed, indexing, and mobile performance.",
    category: "seo",
    date: "2025-04-10",
  },
  {
    id: 6,
    title: "Why Storytelling Improves Content Marketing",
    desc: "Learn how storytelling techniques can increase engagement and brand loyalty.",
    category: "content",
    date: "2025-03-18",
  },
  {
    id: 7,
    title: "Instagram Algorithm Changes Explained",
    desc: "Understand the latest algorithm updates and how to increase reach organically.",
    category: "social",
    date: "2025-06-20",
  },
  {
    id: 8,
    title: "React Performance Optimization Tips",
    desc: "Improve performance using memoization, lazy loading, and optimized rendering.",
    category: "web",
    date: "2025-02-15",
  },
  {
    id: 9,
    title: "Local SEO Strategies for Small Businesses",
    desc: "Boost visibility with Google Business Profile optimization and local keywords.",
    category: "seo",
    date: "2025-01-12",
  },
  {
    id: 10,
    title: "Long-Form Content vs Short Content",
    desc: "Which content format performs better in 2025? We break down the data.",
    category: "content",
    date: "2025-05-30",
  },
  {
    id: 11,
    title: "LinkedIn Marketing Tips for Agencies",
    desc: "Build authority and generate leads through strategic LinkedIn posting.",
    category: "social",
    date: "2025-03-02",
  },
  {
    id: 12,
    title: "Tailwind vs Bootstrap: Developer Perspective",
    desc: "A detailed comparison of modern CSS frameworks used in web development.",
    category: "web",
    date: "2025-06-25",
  },
];


export default function Blog() {
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 2;

  const filteredPosts = useMemo(() => {
    let posts = [...blogPosts];

    if (category !== "all") {
      posts = posts.filter((p) => p.category === category);
    }

    posts.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sort === "asc" ? dateA - dateB : dateB - dateA;
    });

    return posts;
  }, [category, sort]);

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;

  const currentPosts = filteredPosts.slice(
    indexOfFirstPost,
    indexOfLastPost
  );

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <div className="bg-[#F4F8FF] min-h-screen">
      <div className="max-w-7xl mx-auto p-6">

        <h2 className="text-3xl font-bold mb-6 text-[#101935]">
          Our Blog
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mb-8">

          <div>
            <label className="block mb-2 text-[#101935]">
              Filter by Category
            </label>
            <select
              className="w-full bg-white border border-gray-300 rounded-md pl-4 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-[#2A4D9B]"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setCurrentPage(1);  
              }}
            >
              <option value="all">All</option>
              <option value="seo">SEO Optimization</option>
              <option value="content">Content Marketing</option>
              <option value="social">Social Media</option>
              <option value="web">Web Development</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-[#101935]">
              Sort by
            </label>
            <select
              className="w-full bg-white border border-gray-300 rounded-md px-4 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-[#2A4D9B]"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setCurrentPage(1);  
              }}
            >
              <option value="desc">Newest First</option>
              <option value="asc">Oldest First</option>
            </select>
          </div>

        </div>

    
        <div className="space-y-6">
          {currentPosts.map((post) => (
            <div key={post.id} className="border-b pb-6">

              <Link to={`/blog/${post.id}`}>
                <h3 className="text-2xl text-[#2A4D9B] font-semibold hover:underline">
                  {post.title}
                </h3>
              </Link>

              <p className="mt-2">{post.desc}</p>

              <small className="text-gray-500">
                Published on:{" "}
                {new Date(post.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </small>

            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 mt-10">

          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 border rounded disabled:opacity-40"
          >
            Previous
          </button>

          {[...Array(totalPages)].map((_, i) => {
            const page = i + 1;
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded ${
                  currentPage === page
                    ? "bg-blue-600 text-white"
                    : "border"
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            onClick={() =>
              setCurrentPage((p) => Math.min(p + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-4 py-2 border rounded disabled:opacity-40"
          >
            Next
          </button>

        </div>

      </div>
    </div>
  );
}
