import { Link } from "react-router";
import ProjectInfo from "../shared/project_info/ProjectInfo";
import PageTitle from "../shared/page-title/PageTitle";
import SliderZapShift from "../shared/slider/SliderZapShift";
import SliderPortfolio from "../shared/slider/SliderPortfolio";
import SliderBank from "../shared/slider/SliderBank";

const ProjectShowcase = () => {
  const project_title_one = "ZapShift Delivery Management System";
  const project_desc_one = `Zap-Shift Delivery is a web application built to provide a simple and efficient parcel delivery service. The platform supports three types of users: customers who want to send their parcels, riders who work for the company and deliver parcels across the country, and administrators who manage and oversee the entire system. Administrators have access to a dedicated control panel where they can approve or deactivate riders, add or remove admins and other staff members, and monitor the overall workflow to maintain system stability. The application is designed to be easy to use, allowing customers to place delivery requests and complete payments securely through Stripe, ensuring a smooth and reliable service experience.
`;

  const project_title_two = "Portfolio";
  const project_desc_two = `This is my portfolio website built using React, where visitors can contact me by sending an email. The website showcases my projects, helping others understand my skills and experience with the MERN stack. To get in touch, users need to log in first, ensuring a more secure interaction. The site is user-friendly and designed to help visitors get to know me better. I have used motion animations, Google authentication, and EmailJS to make the website more dynamic and engaging.
`;

  const project_title_three = "Bank";
  const project_desc_three = `This is my bank website, created using HTML and Tailwind CSS. It is a simple and interactive website built using the Document Object Model (DOM) to control and manipulate HTML elements. Users can deposit money, withdraw money, and easily check their current balance, providing a basic simulation of banking operations. For testing purposes, visitors can log in using the following credentials: Email: abirm3188@gmail.com, Password: 12345.
`;
  return (
    <section className="py-24 px-6 bg-black text-white">
      <div className="mb-9">
        <PageTitle pageTitle="Projects"></PageTitle>
      </div>
      {/* Project One  */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT – YOUTUBE VIDEO */}
        <SliderZapShift></SliderZapShift>
        {/* RIGHT – PROJECT DESCRIPTION */}
        <div>
          <ProjectInfo
            project_title={project_title_one}
            project_desc={project_desc_one}
          ></ProjectInfo>

          {/* TECH STACK */}
          <div className="flex flex-wrap gap-4 mb-6 text-sm">
            <span className="px-3 py-1 bg-green-600/20 text-green-400 rounded">
              MongoDB
            </span>
            <span className="px-3 py-1 bg-gray-600/20 text-gray-300 rounded">
              Express
            </span>
            <span className="px-3 py-1 bg-sky-600/20 text-sky-400 rounded">
              React
            </span>
            <span className="px-3 py-1 bg-green-600/20 text-green-400 rounded">
              Node.js
            </span>
            <span className="px-3 py-1 bg-indigo-600/20 text-indigo-400 rounded">
              Axios
            </span>
            <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded">
              TanStack Query
            </span>
            <span className="px-3 py-1 bg-pink-600/20 text-pink-400 rounded">
              Stripe
            </span>
            <span className="px-3 py-1 bg-yellow-600/20 text-yellow-400 rounded">
              JWT
            </span>
            <span className="px-3 py-1 bg-orange-600/20 text-orange-400 rounded">
              AOS
            </span>
            <span className="px-3 py-1 bg-teal-600/20 text-teal-400 rounded">
              Tailwind
            </span>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col lg:flex-row gap-5">
            <Link to="https://zap-shift-29c8f.web.app/">
              <button className="btn btn-soft btn-secondary">Website</button>
            </Link>
            <Link to="https://github.com/Abir1373/zap-shift-client">
              <button className="btn btn-soft btn-secondary">
                Client Side Code
              </button>
            </Link>
            <Link to="https://github.com/Abir1373/zap-shift-server">
              <button className="btn btn-soft btn-secondary">
                Server Side Code
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Project Two  */}

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center py-5">
        {/* LEFT – YOUTUBE VIDEO */}
        <SliderPortfolio></SliderPortfolio>
        {/* RIGHT – PROJECT DESCRIPTION */}
        <div>
          <ProjectInfo
            project_title={project_title_two}
            project_desc={project_desc_two}
          ></ProjectInfo>

          {/* TECH STACK */}
          <div className="flex flex-wrap gap-4 mb-6 text-sm">
            <span className="px-3 py-1 bg-sky-600/20 text-sky-400 rounded">
              React
            </span>
            <span className="px-3 py-1 bg-gray-600/20 text-gray-300 rounded">
              React DOM
            </span>
            <span className="px-3 py-1 bg-indigo-600/20 text-indigo-400 rounded">
              React Router
            </span>
            <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded">
              React Hook Form
            </span>
            <span className="px-3 py-1 bg-green-600/20 text-green-400 rounded">
              Axios
            </span>
            <span className="px-3 py-1 bg-pink-600/20 text-pink-400 rounded">
              EmailJS
            </span>
            <span className="px-3 py-1 bg-orange-600/20 text-orange-400 rounded">
              Firebase
            </span>
            <span className="px-3 py-1 bg-yellow-600/20 text-yellow-400 rounded">
              Tailwind CSS
            </span>
            <span className="px-3 py-1 bg-teal-600/20 text-teal-400 rounded">
              Framer Motion
            </span>
            <span className="px-3 py-1 bg-red-600/20 text-red-400 rounded">
              AOS
            </span>
            <span className="px-3 py-1 bg-cyan-600/20 text-cyan-400 rounded">
              SweetAlert2
            </span>
            <span className="px-3 py-1 bg-gray-400/20 text-gray-700 rounded">
              @TailwindCSS/Vite
            </span>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col lg:flex-row gap-5">
            <Link to="https://portfolio-825c6.web.app/">
              <button className="btn btn-soft btn-secondary">Website</button>
            </Link>
            <Link to="https://github.com/Abir1373/zap-shift-client">
              <button className="btn btn-soft btn-secondary">
                Client Side Code
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Project three  */}

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center py-5">
        <SliderBank></SliderBank>
        {/* RIGHT – PROJECT DESCRIPTION */}
        <div>
          <ProjectInfo
            project_title={project_title_three}
            project_desc={project_desc_three}
          ></ProjectInfo>

          {/* TECH STACK */}
          <div className="flex flex-wrap gap-4 mb-6 text-sm">
            <span className="px-3 py-1 bg-orange-600/20 text-orange-400 rounded">
              HTML
            </span>
            <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded">
              CSS
            </span>
            <span className="px-3 py-1 bg-sky-600/20 text-sky-400 rounded">
              React
            </span>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col lg:flex-row gap-5">
            <Link to="https://polite-arithmetic-931ca3.netlify.app/bank.html">
              <button className="btn btn-soft btn-secondary">Website</button>
            </Link>
            <Link to="https://github.com/Abir1373/TechWeb/tree/main/JM/JavaScript/DOM/Baper%20Bank">
              <button className="btn btn-soft btn-secondary">
                Client Side Code
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;
