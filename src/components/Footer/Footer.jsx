import React from "react";
import "./Footer.css";
import { Phone, Mail, Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';


const Footer = () => {
  const footerData = [
    {
      title: "| MotoCulture",
      links: ["Royal Enfield TV", "Custom World", "Art of Motorcycling", "MLG Comics", "Wallpapers"]
    },
    {
      title: "| Reach Us",
      links: ["Locate Us", "Contact Us", "Become a Dealer", "Become a Distributor", "Corporate Enquiry", "FAQs"]
    },
    {
      title: "| Explore",
      links: ["News & Media", "Media Kit", "Press Release", "Since 1901", "Social Mission", "Careers", "About Eicher Motors"]
    },
    {
      title: "| Own a Royal Enfield",
      links: ["Make it Yours", "Finance", "Assured Buyback Programme", "REOwn"]
    }
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        {footerData.map((section, index) => (
          <div key={index} className="footer-column">
            <h4>{section.title}</h4>
            {section.links.map((link, idx) => (
              <a key={idx} href="#">{link}</a>
            ))}
          </div>
        ))}
      </div>
      <div className="second-part">
        <div className="footer-contact">
            <p>For further queries or appointments reach us at:</p>
            <p className="contact-item"><Phone className="icon" /> 1800 210 0008</p>
            <p className="contact-item"><Mail className="icon" /> support@royalenfield.com</p>
        </div>
        <div className="footer-social">
        
            <span className="social-icon"><Facebook /></span>
            <span className="social-icon"><Instagram /></span>
            <span className="social-icon"><Twitter /></span>
            <span className="social-icon"><Linkedin /></span>
            <span className="social-icon"><Youtube /></span>
        </div>

        <div className="footer-links">
            <p>Private Import Policy | Privacy Policy | Terms & Conditions | Cookie Policy</p>
        </div>

        <div className="footer-copy">
            <p>© 2025, Royal Enfield</p>
            <p><small>*T&C apply. Images shown here may differ from actual product.</small></p>
        </div>
      </div>
      
    </footer>
  );
};

export default Footer;
