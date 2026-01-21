import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, Clock } from 'lucide-react';
import { clinicInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Clinic Info */}
          <div className="footer-column">
            <h3 className="footer-title">{clinicInfo.name}</h3>
            <p className="footer-description">
              Your trusted multispecialty dental care provider in New Delhi. CGHS empaneled clinic offering painless treatments with state-of-the-art technology.
            </p>
            <div className="footer-rating">
              <span className="rating-text">⭐ {clinicInfo.rating} Rating</span>
              <span className="review-count">({clinicInfo.reviewCount}+ Reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/cghs">CGHS Panel</Link></li>
              <li><Link to="/resources">Patient Resources</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4 className="footer-heading">Our Services</h4>
            <ul className="footer-links">
              <li><Link to="/services">Root Canal Treatment</Link></li>
              <li><Link to="/services">Dental Implants</Link></li>
              <li><Link to="/services">Cosmetic Dentistry</Link></li>
              <li><Link to="/services">General Dentistry</Link></li>
              <li><Link to="/services">Orthodontics</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-column">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <Phone className="contact-icon" />
                <a href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}>{clinicInfo.phone}</a>
              </li>
              <li>
                <MapPin className="contact-icon" />
                <span>{clinicInfo.address}</span>
              </li>
              <li>
                <Clock className="contact-icon" />
                <span>Mon-Sat: {clinicInfo.hours.weekdays}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} {clinicInfo.name}. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <span>Made with care for your smile</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
