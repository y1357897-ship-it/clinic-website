import React from 'react';
import { Phone, Building2, Shield, FileCheck, Users } from 'lucide-react';
import { clinicInfo } from '../data/mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

const About = () => {
  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">About Pearl White Dental Clinic</h1>
          <p className="page-subtitle">
            Committed to providing exceptional dental care with compassion and professionalism
          </p>
        </div>
      </section>

      <section className="about-content-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2 className="content-title">Our Story</h2>
              <p className="content-paragraph">
                Pearl White Dental Clinic has been serving the New Delhi community as a trusted multispecialty dental care provider and implant center. Located in the heart of Gole Market, we are proud to be a CGHS empaneled clinic, making quality dental care accessible to central government employees and their families.
              </p>
              <p className="content-paragraph">
                With a 4.6-star rating and over 154 positive reviews, our reputation speaks to our commitment to excellence. Our patients consistently praise our professional approach, painless treatment protocols, and the clean, modern environment we maintain.
              </p>
              
              {/* About Image */}
              <div className="about-image-wrapper">
                <img 
                  src={clinicInfo.images.about} 
                  alt="Modern dental clinic interior" 
                  className="about-image"
                />
              </div>
            </div>
            
            <div className="about-stats">
              <Card className="stat-card">
                <CardHeader>
                  <div className="stat-icon-wrapper">
                    <Users className="stat-icon" />
                  </div>
                  <CardTitle className="stat-number">154+</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Happy Patients</CardDescription>
                </CardContent>
              </Card>
              
              <Card className="stat-card">
                <CardHeader>
                  <div className="stat-icon-wrapper">
                    <Shield className="stat-icon" />
                  </div>
                  <CardTitle className="stat-number">4.6⭐</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Patient Rating</CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="facility-section">
        <div className="container">
          <h2 className="section-title">Our Facility</h2>
          <div className="facility-grid">
            <Card className="facility-card">
              <CardHeader>
                <Building2 className="facility-icon" />
                <CardTitle>Modern Equipment</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  State-of-the-art dental technology ensures accurate diagnosis and effective treatment. Our investment in modern equipment reflects our commitment to providing the best care possible.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="facility-card">
              <CardHeader>
                <Shield className="facility-icon" />
                <CardTitle>Sterilization Protocols</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We follow strict sterilization and hygiene protocols to ensure patient safety. All instruments are properly sterilized, and our clinic maintains the highest standards of cleanliness.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="facility-card">
              <CardHeader>
                <FileCheck className="facility-icon" />
                <CardTitle>Comfortable Environment</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Our clinic is designed with patient comfort in mind. From the waiting area to the treatment rooms, we've created a welcoming atmosphere that helps ease dental anxiety.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="approach-section">
        <div className="container">
          <h2 className="section-title">Our Approach to Patient Care</h2>
          
          {/* Feature Image Section */}
          <div className="approach-featured-image">
            <img 
              src={clinicInfo.images.patientCare} 
              alt="Professional dental care" 
              className="featured-image"
            />
          </div>
          
          <div className="approach-content">
            <div className="approach-item">
              <h3 className="approach-title">Patient-First Philosophy</h3>
              <p className="approach-text">
                Every patient is unique, and we tailor our treatments to meet individual needs. We take the time to listen to your concerns and explain all treatment options clearly.
              </p>
            </div>
            
            <div className="approach-item">
              <h3 className="approach-title">Painless Treatment Protocols</h3>
              <p className="approach-text">
                We understand dental anxiety is real. That's why we use advanced painless treatment techniques to ensure your comfort throughout every procedure. Our patients consistently mention minimal to no pain in their reviews.
              </p>
            </div>
            
            <div className="approach-item">
              <h3 className="approach-title">Transparency & Education</h3>
              <p className="approach-text">
                We believe in keeping our patients informed. Before any treatment, we provide detailed explanations of the procedure, expected outcomes, and costs, so you can make informed decisions about your dental health.
              </p>
            </div>
            
            <div className="approach-item">
              <h3 className="approach-title">Professional & Courteous Staff</h3>
              <p className="approach-text">
                Our experienced dental team is not only highly qualified but also warm and approachable. We strive to create a friendly atmosphere where you feel comfortable and cared for.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Experience the Pearl White Difference</h2>
          <p className="cta-subtitle">Join our family of satisfied patients and discover quality dental care</p>
          <a href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}>
            <Button className="cta-button">
              <Phone className="button-icon" />
              Call Us: {clinicInfo.phone}
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
