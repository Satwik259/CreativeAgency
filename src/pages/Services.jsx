import seo from "../../images/service_seo.jpg";
import content from "../../images/service_content.jpg";
import social from "../../images/service_social.jpg";
import web from "../../images/service_web.jpg";

export default function Services() {
  return (
    <div className="bg-[#F4F8FF] min-h-screen">
      <div className="max-w-7xl mx-auto p-6">

        <h2 className="text-3xl font-bold mb-8">Our Services</h2>

        <div className="grid md:grid-cols-2 gap-10 items-center mb-10">
          <img src={seo} />
          <div>
            <h3 className="text-xl font-semibold">SEO Optimization</h3>
            <p>Boost your website visibility and rankings with our expert SEO services.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center mb-10">
          <div>
            <h3 className="text-xl font-semibold">Content Marketing</h3>
            <p>We craft compelling content strategies that engage your audience.</p>
          </div>
          <img src={content} />
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center mb-10">
          <img src={social} />
          <div>
            <h3 className="text-xl font-semibold">Social Media Management</h3>
            <p>Expand your online presence through effective social media strategies.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-xl font-semibold">Web Development</h3>
            <p>Our development team builds responsive websites.</p>
          </div>
          <img src={web} />
        </div>

      </div>
    </div>
  );
}
