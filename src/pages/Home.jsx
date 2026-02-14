import hero from "../../images/hero.jpg";
import seo from "../../images/service_seo.jpg";
import content from "../../images/service_content.jpg";
import social from "../../images/service_social.jpg";
import web from "../../images/service_web.jpg";
import ServiceCard from "../components/ServiceCard";

export default function Home() {
  return (
    <div className="bg-[#F4F8FF] min-h-screen">
      <div className="max-w-7xl mx-auto p-6">

        <img src={hero} className="w-full mb-6" />

        <h2 className="text-3xl font-bold mb-2">
          Welcome to Our Creative Agency
        </h2>

        <p className="mb-8">
          We help businesses grow with innovative marketing solutions.
        </p>

        <div className="grid md:grid-cols-4 gap-6">
          <ServiceCard img={seo} title="SEO Optimization" desc="Boost your visibility online." />
          <ServiceCard img={content} title="Content Marketing" desc="Engage audiences with great content." />
          <ServiceCard img={social} title="Social Media Management" desc="Grow your brand on social platforms." />
          <ServiceCard img={web} title="Web Development" desc="Modern and responsive websites." />
        </div>
      </div>
    </div>
  );
}
