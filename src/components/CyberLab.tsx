import { FiEye } from "react-icons/fi";
import "./styles/CyberLab.css";

const cyberLabs = [
  {
    title: "Cryptography Lab",
    link: "https://drive.google.com/file/d/19BCso-7Sh_Iek6FBRvPmH3AcHLcENZKp/view?usp=sharing",
  },
  {
    title: "Capture TCP flags using Wireshark",
    link: "https://drive.google.com/file/d/15DrDqAOv0qgaOz7xYjqm2mRhH_A0hz4V/view?usp=sharing",
  },
  {
    title: "NMAP",
    link: "https://drive.google.com/file/d/1MxkX5QWp1oO-LKKBFWeiTdnDlb84hkuu/view?usp=sharing",
  },
  {
    title: "Configuring and Testing HTTPS on a Web Server",
    link: "https://drive.google.com/file/d/1YuK5MPKlcCNCW9p1GjUJ2nE672zhXGqM/view?usp=sharing",
  },
  {
    title: "GPG (GNU Privacy Guard)",
    link: "https://drive.google.com/file/d/1hecafbI20IUY8bjcnwMt4uk5Mst1RjUb/view?usp=sharing",
  },
  {
    title: "DDoS Attack Simulation and Mitigation Strategies",
    link: "https://drive.google.com/file/d/1seLO1uYvGUSMaKHSSU1KLDn9eKGVvgni/view?usp=sharing",
  },
  {
    title: "DNS Spoofing Lab",
    link: "https://drive.google.com/file/d/1BMkKWdJu5OFaAsR9WSjgnwp5vh62In2m/view?usp=sharing",
  },
  {
    title: "Snort IDS (Intrusion Detection System)",
    link: "https://drive.google.com/file/d/1BMkKWdJu5OFaAsR9WSjgnwp5vh62In2m/view?usp=sharing",
  },
  {
    title: "Extracting Packets using Scapy",
    link: "https://drive.google.com/file/d/10puJIpwRop_IO8WywFUt9EjHuBHyCi8a/view?usp=sharing",
  },
  {
    title: "Firewall Configuration using IPTABLES",
    link: "https://drive.google.com/file/d/1Blnhd4sLY7BI0iOrwaGFgOCrAOVgCEUL/view?usp=sharing",
  },
];

const CyberLab = () => {
  const handleViewClick = (link: string) => {
    window.open(link, "_blank");
  };

  return (
    <div className="cyber-lab-section" id="cyber-lab">
      <div className="cyber-lab-container section-container">
        <h2>
          My <span>Cyber Lab</span>
        </h2>

        <div className="cyber-lab-list">
          {cyberLabs.map((lab, index) => (
            <div className="cyber-lab-item" key={index}>
              <div className="lab-index">{String(index + 1).padStart(2, "0")}</div>
              <div className="lab-content">
                <h3>{lab.title}</h3>
              </div>
              <button
                className="lab-view-btn"
                onClick={() => handleViewClick(lab.link)}
                aria-label={`View ${lab.title}`}
                data-cursor="disable"
              >
                <FiEye />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CyberLab;
