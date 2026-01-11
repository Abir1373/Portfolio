import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaGithub, FaLinkedin } from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";
import user from "../../../assets/user.jpg";
import { Link } from "react-router";

const UpperSection = () => {
  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      {/* LEFT */}
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl text-gray-300">Hey there, I'm</h1>

        <motion.h1
          className="text-5xl md:text-6xl font-bold text-orange-400"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Dewan Abir Mahmud
        </motion.h1>

        <p className="text-lg text-gray-400 leading-relaxed">
          I am a creative thinker who enjoys exploring new ideas and solving
          problems in unique ways. I love challenging myself, experimenting with
          fresh approaches, and building innovative solutions using modern and
          vibrant technologies. I am passionate about collaborating with others
          to bring diverse perspectives together and craft better solutions.
          Continuous learning is at the heart of what I do, allowing me to stay
          updated with emerging technologies and best practices. I strive to
          create applications that are not only functional but also meaningful
          and enjoyable for users. Every project I take on is an opportunity to
          innovate, grow, and make a positive impact through technology.
        </p>

        {/* STACK */}
        <div>
          <h2 className="text-2xl font-semibold text-green-400 mb-3">
            MERN Stack Developer
          </h2>
          <div className="flex gap-6 text-4xl">
            <SiMongodb className="text-green-600" />
            <SiExpress className="text-gray-400" />
            <FaReact className="text-sky-500 animate-spin-slow" />
            <FaNodeJs className="text-green-500" />
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-4 mt-4">
          <Link
            to="/projects"
            className="px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-lg font-semibold transition"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 border border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-black rounded-lg transition"
          >
            Contact Me
          </Link>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex justify-center">
        <motion.img
          src={user}
          alt="Profile"
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-orange-400 shadow-xl"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
};

export default UpperSection;
