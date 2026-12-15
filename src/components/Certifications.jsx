import React, { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import {
  AiOutlineLink,
  AiOutlineTrophy,
} from "react-icons/ai";
import { BiAward, BiBadgeCheck } from "react-icons/bi";
import { SiOracle, SiMongodb } from "react-icons/si";
import { FaReact, FaAward } from "react-icons/fa";

import agenticAiCert from "../assets/Certificate_Agentic_AI.png";
import ragCert from "../assets/RAG_Certificate.png";
import fdePlaybookCert from "../assets/FDE_Playbook_Certificate.png";
import codingNinjasCert from "../assets/CodingNingaGenAICertificate.jpg";

const certifications = [
  {
    id: 1,
    title: "Agentic AI: Agent Memory and AI Skills",
    issuer: "Scaler Topics",
    date: "November 2026",
    description:
      "Completed 7 modules and video tutorials covering agent memory architectures, reusable AI skills, and structured agent workflows.",
    type: "certificate",
    icon: <BiAward size={40} />,
    color: "from-blue-600 to-indigo-700",
    verified: true,
    image: agenticAiCert,
    credentialLink: "#",
  },
  {
    id: 2,
    title: "Designing Scalable RAG Pipelines",
    issuer: "Scaler Masterclass",
    date: "October 2026",
    description:
      "Completed Scaler's masterclass on designing retrieval-augmented generation pipelines, vector search workflows, and production LLM grounding.",
    type: "certificate",
    icon: <BiAward size={40} />,
    color: "from-sky-500 to-blue-700",
    verified: true,
    image: ragCert,
    credentialLink: "#",
  },
  {
    id: 3,
    title: "The FDE Playbook: Build & Deploy AI in 3 Hours",
    issuer: "Scaler Masterclass",
    date: "October 2026",
    description:
      "Completed Scaler's Forward Deployed Engineer masterclass focused on rapid AI solution prototyping, client workflow mapping, and end-to-end deployment.",
    type: "certificate",
    icon: <BiAward size={40} />,
    color: "from-blue-600 to-indigo-700",
    verified: true,
    image: fdePlaybookCert,
    credentialLink: "#",
  },
  {
    id: 4,
    title: "Zero to GenAI Developer",
    issuer: "Coding Ninjas",
    date: "2026",
    description:
      "Completed Coding Ninjas' GenAI developer session on building practical generative AI applications and production workflows (Certificate No: 585323).",
    type: "certificate",
    icon: <FaAward size={40} />,
    color: "from-orange-500 to-amber-600",
    verified: true,
    image: codingNinjasCert,
    credentialLink: "#",
  },
  {
    id: 5,
    title: "Oracle Cloud Infrastructure AI Foundations Associate",
    issuer: "Oracle",
    date: "2024",
    description:
      "Oracle OCI AI Foundations certified - expertise in cloud native development and AI powered features for fintech and business automation.",
    type: "certificate",
    icon: <SiOracle size={40} />,
    color: "from-red-500 to-orange-600",
    verified: true,
    credentialLink:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=35E4718E72EB34E1B4BC8D672A79C3ECFBDAFD90CC0471210E83146A545539AE",
  },
  {
    id: 6,
    title: "Deloitte Australia - Data Analytics Job Simulation",
    issuer: "Deloitte Australia",
    date: "2024",
    description:
      "Completed comprehensive data analytics simulation focusing on business intelligence and data-driven decision making.",
    type: "certificate",
    icon: <BiAward size={40} />,
    color: "from-green-500 to-emerald-600",
    verified: true,
    credentialLink:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_iTj4YEJRG6d3yXY6Q_1756885455100_completion_certificate.pdf",
  },
  {
    id: 7,
    title: "Tata - GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata",
    date: "2024",
    description:
      "Advanced data analytics and AI implementation with focus on GenAI technologies and practical applications.",
    type: "certificate",
    icon: <FaAward size={40} />,
    color: "from-blue-500 to-cyan-600",
    verified: true,
    credentialLink:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_iTj4YEJRG6d3yXY6Q_1756486938090_completion_certificate.pdf",
  },
  {
    id: 8,
    title: "Full Stack Development (1-Year Program)",
    issuer: "Kodu - Powered by Dhurina",
    date: "January 2024 - April 2025",
    description:
      "Comprehensive MERN stack training with hands-on projects. Built production-grade applications with React, Node.js, Express, and MongoDB.",
    type: "certificate",
    icon: <FaReact size={40} />,
    color: "from-purple-500 to-pink-600",
    verified: true,
    credentialLink: "#",
  },
  {
    id: 9,
    title: "Full Stack Development Internship (6-Month)",
    issuer: "Kodu - Powered by Dhurina",
    date: "October 2024 - April 2025",
    description:
      "Worked on frontend and full stack application development, reusable UI components, API integration, and responsive web interfaces.",
    type: "certificate",
    icon: <SiMongodb size={40} />,
    color: "from-green-600 to-teal-600",
    verified: true,
    credentialLink: "#",
  },
  {
    id: 10,
    title: "Advertisement Frontend - Recognition",
    issuer: "Kodu (Powered by Dhurina)",
    date: "April 2025",
    description:
      "Recognized for outstanding frontend development work and production-ready advertisement application.",
    type: "badge",
    icon: <AiOutlineTrophy size={40} />,
    color: "from-yellow-500 to-orange-500",
    verified: false,
  },
  {
    id: 11,
    title: "RC Gemini - Performance Excellence",
    issuer: "RC Gemini",
    date: "May 2025",
    description:
      "Recognized for contribution to CRM development, frontend engineering, and scalable business workflow implementation.",
    type: "badge",
    icon: <BiBadgeCheck size={40} />,
    color: "from-indigo-500 to-purple-600",
    verified: false,
  },
  {
    id: 12,
    title: "RC Gemini - Outstanding Contribution",
    issuer: "RC Gemini",
    date: "July 2025",
    description:
      "Recognized for consistently delivering projects ahead of deadlines and performance-based achievements.",
    type: "badge",
    icon: <AiOutlineTrophy size={40} />,
    color: "from-pink-500 to-rose-600",
    verified: false,
  },
];

const Certifications = ({ id }) => {
  const [filter, setFilter] = useState("all");
  const [selectedCert, setSelectedCert] = useState(null);

  const filteredCerts = certifications.filter((cert) => {
    if (filter === "all") return true;
    return cert.type === filter;
  });

  return (
    <div className="max-w-[1300px] mx-auto p-6 md:p-20 min-h-screen" id={id}>
      <Reveal>
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-200 mb-4">
              Certificates & <span className="text-purple-400">Badges</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl">
              Professional credentials, certifications, and technical program achievements.
            </p>
          </div>

          <div className="flex gap-4 mt-6 md:mt-0 flex-wrap justify-center">
            <button
              onClick={() => setFilter("all")}
              style={{
                padding: "0.5rem 1.5rem",
                borderRadius: "0.5rem",
                fontWeight: "600",
                backgroundColor: filter === "all" ? "#a855f7" : "#374151",
                color: "white",
                transition: "all 0.3s",
                border: filter === "all" ? "2px solid #c084fc" : "none",
              }}
              className="hover:scale-105"
            >
              All ({certifications.length})
            </button>
            <button
              onClick={() => setFilter("certificate")}
              style={{
                padding: "0.5rem 1.5rem",
                borderRadius: "0.5rem",
                fontWeight: "600",
                backgroundColor:
                  filter === "certificate" ? "#a855f7" : "#374151",
                color: "white",
                transition: "all 0.3s",
                border:
                  filter === "certificate" ? "2px solid #c084fc" : "none",
              }}
              className="hover:scale-105"
            >
              Certificates (
              {certifications.filter((c) => c.type === "certificate").length})
            </button>
            <button
              onClick={() => setFilter("badge")}
              style={{
                padding: "0.5rem 1.5rem",
                borderRadius: "0.5rem",
                fontWeight: "600",
                backgroundColor: filter === "badge" ? "#a855f7" : "#374151",
                color: "white",
                transition: "all 0.3s",
                border: filter === "badge" ? "2px solid #c084fc" : "none",
              }}
              className="hover:scale-105"
            >
              Badges (
              {certifications.filter((c) => c.type === "badge").length})
            </button>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCerts.map((cert, index) => (
          <Reveal key={cert.id}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 group"
            >
              {cert.verified && (
                <div
                  style={{
                    position: "absolute",
                    top: "1rem",
                    right: "1rem",
                    zIndex: 10,
                    backgroundColor: "#10b981",
                    padding: "0.4rem 0.8rem",
                    borderRadius: "9999px",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    fontSize: "0.75rem",
                    fontWeight: "700",
                    color: "white",
                  }}
                >
                  <BiBadgeCheck size={16} />
                  Verified
                </div>
              )}

              {cert.image ? (
                <div
                  onClick={() => setSelectedCert(cert)}
                  className="h-44 w-full bg-gray-950 overflow-hidden cursor-pointer relative"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ) : (
                <div
                  className={`h-32 bg-gradient-to-br ${cert.color} flex items-center justify-center relative overflow-hidden`}
                >
                  <div className="text-white relative z-10">{cert.icon}</div>
                </div>
              )}

              <div style={{ padding: "1.5rem" }}>
                <div
                  style={{
                    display: "inline-block",
                    backgroundColor:
                      cert.type === "badge" ? "#eab308" : "#8b5cf6",
                    color: "white",
                    padding: "0.25rem 0.75rem",
                    borderRadius: "0.5rem",
                    fontSize: "0.75rem",
                    fontWeight: "700",
                    marginBottom: "1rem",
                    textTransform: "uppercase",
                  }}
                >
                  {cert.type}
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors leading-tight">
                  {cert.title}
                </h3>

                <p className="text-purple-400 font-semibold text-sm mb-1">
                  {cert.issuer}
                </p>

                <p className="text-gray-500 text-xs mb-3 flex items-center gap-1">
                  📅 {cert.date}
                </p>

                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {cert.description}
                </p>

                <div className="flex gap-2 flex-wrap">
                  {cert.image && (
                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white text-sm font-semibold rounded-md hover:bg-purple-700 transition-all cursor-pointer"
                    >
                      <BiBadgeCheck size={16} /> View Proof
                    </button>
                  )}

                  {cert.credentialLink && cert.credentialLink !== "#" && (
                    <a
                      href={cert.credentialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white text-sm font-semibold rounded-md hover:bg-purple-700 transition-all"
                    >
                      <AiOutlineLink size={16} /> View Link
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-gray-900 border border-gray-700 rounded-2xl max-w-3xl w-full p-4 md:p-6 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-lg md:text-xl font-bold text-white">
                  {selectedCert.title}
                </h3>
                <p className="text-purple-400 text-sm">
                  {selectedCert.issuer} • {selectedCert.date}
                </p>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-lg text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="bg-gray-950 rounded-xl overflow-hidden flex items-center justify-center">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Certifications;