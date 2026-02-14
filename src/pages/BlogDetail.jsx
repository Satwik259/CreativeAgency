import { useParams } from "react-router-dom";

export default function BlogDetail() {

   const blogPosts = [
  {
    id: "1",
    title: "How SEO Can Transform Your Business",
    content: `
Search Engine Optimization (SEO) is one of the most powerful tools businesses can use to improve their online presence. By optimizing website structure, content quality, and technical performance, companies can reach the right audience at the right time.

A strong SEO strategy focuses on keyword research, high-quality content creation, and performance optimization. Businesses that invest in SEO often see increased organic traffic, higher engagement rates, and improved brand credibility.

Beyond rankings, SEO helps create a better user experience. Faster page loading, mobile-friendly design, and structured navigation all contribute to improved conversions and long-term growth.
`,
  },
  {
    id: "2",
    title: "Content is Still King in 2025",
    content: `
Content marketing continues to be the foundation of successful digital strategies. High-quality content builds trust with your audience while positioning your brand as an industry authority.

In 2025, the focus has shifted toward value-driven storytelling. Instead of pushing products, brands are educating users through blogs, videos, and interactive experiences. Consistency, authenticity, and clear messaging are essential to stand out in a crowded market.
`,
  },
  {
    id: "3",
    title: "Top 5 Social Media Trends This Year",
    content: `
Social media platforms continue to evolve rapidly, and brands must adapt to stay relevant. Short-form video content, creator collaborations, and personalized messaging are shaping engagement strategies this year.

Authenticity has become more important than ever. Users respond better to behind-the-scenes content, user-generated media, and transparent communication.
`,
  },
  {
    id: "4",
    title: "Building Modern Websites That Convert",
    content: `
Modern web development goes beyond design aesthetics — it focuses on performance, usability, and accessibility. A well-structured website guides visitors naturally toward key actions.

Responsive layouts, fast loading speeds, and intuitive navigation are essential components of high-converting websites.
`,
  },

  // ⭐ NEW CONTENT FOR NEW POSTS

  {
    id: "5",
    title: "Technical SEO Checklist for 2025",
    content: `
Technical SEO ensures search engines can crawl and index your website efficiently. Key areas include improving Core Web Vitals, optimizing structured data, and maintaining clean URL structures.

Regular audits help identify broken links, duplicate content, and performance issues that may harm rankings.
`,
  },
  {
    id: "6",
    title: "Why Storytelling Improves Content Marketing",
    content: `
Storytelling builds emotional connections with audiences. Instead of focusing only on product features, brands that tell relatable stories see higher engagement and stronger loyalty.

Narratives help simplify complex topics and make content more memorable.
`,
  },
  {
    id: "7",
    title: "Instagram Algorithm Changes Explained",
    content: `
Instagram’s algorithm now prioritizes meaningful interactions and consistent posting schedules. Reels and short-form video content continue to dominate engagement metrics.

Understanding audience behavior through analytics is essential for long-term growth.
`,
  },
  {
    id: "8",
    title: "React Performance Optimization Tips",
    content: `
Performance optimization in React includes memoization, code splitting, lazy loading, and reducing unnecessary re-renders.

Using tools like React DevTools Profiler helps developers identify performance bottlenecks quickly.
`,
  },
  {
    id: "9",
    title: "Local SEO Strategies for Small Businesses",
    content: `
Local SEO focuses on improving visibility within geographic areas. Optimizing Google Business Profile listings, collecting reviews, and using local keywords can significantly increase traffic.

Consistency in business information across directories is also crucial.
`,
  },
  {
    id: "10",
    title: "Long-Form Content vs Short Content",
    content: `
Long-form content performs well for SEO and deep learning topics, while short-form content works better for quick engagement on social platforms.

A balanced strategy that combines both formats often produces the best results.
`,
  },
  {
    id: "11",
    title: "LinkedIn Marketing Tips for Agencies",
    content: `
LinkedIn remains a powerful platform for B2B marketing. Agencies can build authority by sharing case studies, industry insights, and thought leadership content.

Consistency and professional branding help establish trust with potential clients.
`,
  },
  {
    id: "12",
    title: "Tailwind vs Bootstrap: Developer Perspective",
    content: `
Tailwind provides utility-first styling that improves development speed, while Bootstrap offers prebuilt UI components.

Choosing between them depends on project requirements, customization needs, and team workflow preferences.
`,
  },
];



    const { id } = useParams();

    const post = blogPosts.find((p) => p.id === id);

    return (
        <div className="bg-[#F4F8FF] min-h-screen">
            <div className="max-w-7xl mx-auto p-6">

                <h2 className="text-3xl font-bold mb-3 text-[#101935]">
                    Blog Detail
                </h2>

                {post ? (
                    <>
                        <h3 className="text-2xl font-semibold text-[#2A4D9B] mb-3">
                            {post.title}
                        </h3>

                        <p className="whitespace-pre-line text-gray-700 leading-relaxed">
                            {post.content}
                        </p>
                    </>
                ) : (
                    <p>Placeholder blog post</p>
                )}

            </div>
        </div>
    );
}
