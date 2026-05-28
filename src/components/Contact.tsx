import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="https://www.linkedin.com/in/devkumar065"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — devkumar065
              </a>
            </p>
            <p>
              <a
                href="mailto:mr.devyadav065@gmail.com"
                data-cursor="disable"
              >
                Email — mr.devyadav065@gmail.com
              </a>
            </p>
            <h4>Available For</h4>
            <p>Website Security Testing</p>
            <p>Penetration Testing</p>
            <p>Portfolio Development</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/devkumar065"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/devkumar065"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://tryhackme.com/p/mr.devyadav065"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              TryHackMe <MdArrowOutward />
            </a>
            <a
              href="https://leetcode.com/u/devkumar0065/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LeetCode <MdArrowOutward />
            </a>
            <a
              href="https://bugcrowd.com/h/sorry_broo"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Bug Crowd <MdArrowOutward />
            </a>
            <a
              href="mailto:mr.devyadav065@gmail.com"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Dev Kumar</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
