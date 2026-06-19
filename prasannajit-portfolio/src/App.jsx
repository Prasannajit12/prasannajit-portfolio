import profile from "./assets/profile.jpg";
import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaServer,
  FaPhoneAlt,
  FaLinkedin,
  FaGithub,
  FaUserTie,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaPython,
  FaDatabase,
} from "react-icons/fa";

function App() {
  const skillCategories = [
    {
      category: "Frontend Development",
      items: [
        { icon: <FaHtml5 />, title: "HTML" },
        { icon: <FaCss3Alt />, title: "CSS" },
        { icon: <FaJsSquare />, title: "JavaScript" },
        { icon: <FaReact />, title: "React" },
      ],
    },
    {
      category: "IT Support & Networking",
      items: [
        { icon: <FaLaptopCode />, title: "Technical Support" },
        { icon: <FaUserTie />, title: "Application Support" },
        { icon: <FaServer />, title: "Networking" },
        { icon: <FaPhoneAlt />, title: "Customer Support" },
      ],
    },
    {
      category: "Databases & Tools",
      items: [
        { icon: <FaDatabase />, title: "SQL" },
        { icon: <FaPython />, title: "Python" },
        { icon: <span style={{ fontSize: "2.3rem" }}>💼</span>, title: "CRM Tools" },
        { icon: <span style={{ fontSize: "2.3rem" }}>🎟️</span>, title: "Ticketing Tools" },
      ],
    },
  ];

  // Array to build the interactive nav items dynamically
  const navItems = ["About", "Skills", "Experience", "Education", "Projects", "Certifications", "Contact"];

  return (
    <div
      style={{
        background: "linear-gradient(135deg,#020617,#052e16)",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* NAVBAR WITH BOX ANIMATIONS */}
      <nav
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "15px",
          padding: "20px",
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(0,0,0,0.4)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        {navItems.map((item) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={navStyle}
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(34, 197, 94, 0.15)", // Subtle green box fill
              borderColor: "rgba(34, 197, 94, 0.4)",      // Green border box outline
              color: "#22c55e",                            // Text changes to green on hover
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            {item}
          </motion.a>
        ))}
      </nav>

      {/* HERO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "80px 20px",
        }}
      >
        <motion.img
          whileHover={{ scale: 1.05 }}
          src={profile}
          alt="Profile"
          style={{
            width: "200px",
            height: "200px",
            objectFit: "cover",
            borderRadius: "50%",
            border: "5px solid #22c55e",
            boxShadow: "0 0 40px #22c55e",
          }}
        />

        <h1 
          style={{ 
            fontSize: "clamp(2.5rem, 6vw, 5rem)", 
            marginTop: "25px", 
            marginBottom: "15px",
            lineHeight: "1.3",
            width: "100%"
          }}
        >
          Prasannajit Panigrahi
        </h1>

        <h2 style={{ color: "#22c55e", marginBottom: "25px", padding: "0 10px" }}>
          Technical Support | Service Desk | Application Support
        </h2>

        <p style={{ maxWidth: "800px", lineHeight: "1.8", fontSize: "1.1rem", opacity: 0.9, padding: "0 20px" }}>
          Computer Science Engineering Graduate with experience in Technical Support, Customer Service and US Taxation. 
          Passionate about IT Support, Networking, Cloud Technologies, and Problem Solving.
        </p>

        <div style={{ display: "flex", gap: "15px", marginTop: "30px" }}>
          <a href="/prasnnajit_cv_2026_may.pdf" download>
            <button style={buttonStyle}>Download Resume</button>
          </a>
          <a href="#contact">
            <button style={outlineButton}>Contact Me</button>
          </a>
        </div>
      </motion.section>

      {/* ABOUT SECTION */}
      <section id="about" style={sectionStyle}>
        <h2 style={headingStyle}>About Me</h2>
        <p style={{ maxWidth: "900px", margin: "auto", lineHeight: "1.8", fontSize: "1.1rem", textAlign: "center" }}>
          I am a Computer Science Engineering graduate with experience in Technical Support, Application Support and US Taxation.
          I enjoy solving technical problems, helping users, and continuously learning new technologies like AWS and Python.
        </p>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" style={sectionStyle}>
        <h2 style={headingStyle}>Skills & Expertise</h2>
        
        {skillCategories.map((cat, catIdx) => (
          <div key={catIdx} style={{ marginBottom: "40px" }}>
            <h3 style={{ color: "#22c55e", marginBottom: "20px", fontSize: "1.5rem" }}>{cat.category}</h3>
            <div 
              style={{ 
                display: "grid", 
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", 
                gap: "20px" 
              }}
            >
              {cat.items.map((skill, skillIdx) => (
                <motion.div
                  key={skillIdx}
                  whileHover={{ scale: 1.05 }}
                  style={cardStyle}
                >
                  <div style={{ fontSize: "2.3rem", color: "#22c55e", marginBottom: "10px" }}>
                    {skill.icon}
                  </div>
                  <h4 style={{ margin: 0, fontSize: "1.1rem", fontWeight: "600" }}>{skill.title}</h4>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" style={sectionStyle}>
        <h2 style={headingStyle}>Experience</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ scale: 1.03, y: -10 }}
            style={certCard}
          >
            <h3 style={{ margin: "0 0 5px 0" }}>AOTax Consulting Pvt Ltd</h3>
            <p style={{ color: "#22c55e", fontWeight: "bold", margin: "0 0 5px 0" }}>
              US Taxation Executive
            </p>
            <p style={{ opacity: 0.7, margin: 0, fontSize: "0.9rem" }}>Oct 2025 – Present</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ scale: 1.03, y: -10 }}
            style={certCard}
          >
            <h3 style={{ margin: "0 0 5px 0" }}>FortunaPix Pvt Ltd</h3>
            <p style={{ color: "#22c55e", fontWeight: "bold", margin: "0 0 5px 0" }}>
              Technical Support
            </p>
            <p style={{ opacity: 0.7, margin: 0, fontSize: "0.9rem" }}>Jan 2025 – May 2025</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ scale: 1.03, y: -10 }}
            style={certCard}
          >
            <h3 style={{ margin: "0 0 5px 0" }}>Tech Mahindra</h3>
            <p style={{ color: "#22c55e", fontWeight: "bold", margin: "0 0 5px 0" }}>
              Customer Support Executive
            </p>
            <p style={{ opacity: 0.7, margin: 0, fontSize: "0.9rem" }}>Feb 2024 – Jan 2025</p>
          </motion.div>

        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" style={sectionStyle}>
        <h2 style={headingStyle}>Education</h2>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            style={{ ...cardStyle, maxWidth: "600px", width: "100%", textAlign: "center" }}
          >
            <h3 style={{ margin: "0 0 10px 0" }}>B.Tech - Computer Science Engineering</h3>
            
            <p style={{ margin: "0 0 8px 0" }}>
              <a 
                href="http://www.gietbbsr.edu.in" 
                target="_blank" 
                rel="noreferrer" 
                style={{ 
                  color: "#22c55e", 
                  fontWeight: "bold", 
                  textDecoration: "none",
                  borderBottom: "1px dashed #22c55e",
                  transition: "opacity 0.2s"
                }}
                onMouseOver={(e) => e.target.style.opacity = "0.8"}
                onMouseOut={(e) => e.target.style.opacity = "1"}
              >
                Gandhi Institute of Excellent Technocrats
              </a>
            </p>
            
            <p style={{ opacity: 0.7, margin: 0, fontSize: "0.95rem" }}>2019 - 2023</p>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" style={sectionStyle}>
        <h2 style={headingStyle}>Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "25px" }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -10 }}
            style={certCard}
          >
            <h3>Portfolio Website</h3>
            <p style={{ opacity: 0.8 }}>Developed a responsive personal portfolio using React, Vite, and Framer Motion for smooth animations.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -10 }}
            style={certCard}
          >
            <h3>Technical Support System</h3>
            <p style={{ opacity: 0.8 }}>Implemented troubleshooting workflows and resolved complex technical issues for end-users.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -10 }}
            style={certCard}
          >
            <h3>US Taxation Flow</h3>
            <p style={{ opacity: 0.8 }}>Optimized the documentation process for tax return preparation, ensuring 100% compliance.</p>
          </motion.div>
        </div>
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section id="certifications" style={sectionStyle}>
        <h2 style={headingStyle}>Certifications</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "25px" }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -10 }}
            style={certCard}
          >
            <h3>☁️ AWS Cloud Practitioner</h3>
            <p>Currently Learning</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -10 }}
            style={certCard}
          >
            <h3>🗄 SQL Fundamentals</h3>
            <p>Database & Query Management</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -10 }}
            style={certCard}
          >
            <h3>🐍 Python Basics</h3>
            <p>Programming Fundamentals</p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" style={sectionStyle}>
        <h2 style={headingStyle}>Contact Me</h2>
        <div style={{ textAlign: "center", lineHeight: "2" }}>
          <p>📍 Hyderabad, Telangana</p>
          <p>📧 prasannajitpanigrahi12@gmail.com</p>
          <p>📱 +91 6372735873 / 8480917417</p>
        </div>

        <div style={{ marginTop: "20px", display: "flex", justifyContent: "center", gap: "25px", fontSize: "3rem" }}>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: "#22c55e" }}>
            <FaLinkedin />
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" style={{ color: "#22c55e" }}>
            <FaGithub />
          </a>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer
        style={{
          textAlign: "center",
          padding: "30px",
          marginTop: "50px",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          color: "rgba(255, 255, 255, 0.7)",
          fontSize: "0.95rem"
        }}
      >
        © 2026 Prasannajit Panigrahi | All Rights Reserved
      </footer>
    </div>
  );
}

// STYLES
const navStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "16px",
  fontWeight: "500",
  padding: "8px 16px",
  borderRadius: "8px",
  border: "1px solid transparent",
  transition: "color 0.2s, border-color 0.2s",
};

const buttonStyle = { background: "#22c55e", color: "white", border: "none", padding: "15px 25px", borderRadius: "10px", cursor: "pointer", fontWeight: "bold" };
const outlineButton = { background: "transparent", color: "#22c55e", border: "2px solid #22c55e", padding: "15px 25px", borderRadius: "10px", cursor: "pointer", fontWeight: "bold" };
const sectionStyle = { padding: "80px 20px", maxWidth: "1200px", margin: "0 auto", width: "100%", boxSizing: "border-box" };
const headingStyle = { color: "#22c55e", textAlign: "center", marginBottom: "40px", fontSize: "2.5rem" };

const cardStyle = {
  background: "rgba(255,255,255,0.08)",
  padding: "25px",
  borderRadius: "15px",
};

const certCard = {
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(12px)",
  border: "1px solid rgba(34,197,94,0.3)",
  borderRadius: "20px",
  padding: "30px",
  textAlign: "center",
  cursor: "pointer",
  transition: "0.3s",
  boxShadow: "0 0 20px rgba(34,197,94,0.15)",
};

export default App;