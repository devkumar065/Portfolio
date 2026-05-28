import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My skills <span>&</span>
          <br /> expertise
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cyber Security</h4>
                <h5>Specialization</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Focused on ethical hacking, penetration testing, and security vulnerability assessment. Hands-on experience with network security, web application security, and security tool development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Development</h4>
                <h5>Full Stack</h5>
              </div>
              <h3>Skills</h3>
            </div>
            <p>
              Building secure web applications with modern technologies. Expertise in frontend frameworks, backend development, and implementing security best practices in web development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Linux & Tools</h4>
                <h5>Environment Mastery</h5>
              </div>
              <h3>Core</h3>
            </div>
            <p>
              Advanced proficiency with Linux environments, command-line tools, and security utilities. Experience with Nmap, Wireshark, Metasploit, and other industry-standard security tools.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Continuous Learning</h4>
                <h5>Professional Growth</h5>
              </div>
              <h3>Ongoing</h3>
            </div>
            <p>
              Actively pursuing advanced certifications and hands-on challenges. Committed to staying updated with latest cybersecurity trends and helping organizations secure their digital infrastructure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
