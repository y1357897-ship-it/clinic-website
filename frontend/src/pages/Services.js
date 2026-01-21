import React from 'react';
import { Phone } from 'lucide-react';
import * as Icons from 'lucide-react';
import { topServices, clinicInfo } from '../data/mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

const Services = () => {
  const IconComponent = ({ iconName, className }) => {
    const Icon = Icons[iconName];
    return Icon ? <Icon className={className} /> : null;
  };

  const allServices = [
    ...topServices,
    {
      id: 6,
      title: "Prosthodontics",
      description: "Dentures, crowns, and bridges for restoring function and aesthetics. Custom-fitted dental prosthetics for natural appearance.",
      icon: "Gem",
      featured: false
    },
    {
      id: 7,
      title: "Pediatric Dentistry",
      description: "Child-friendly dental care with gentle approach. Preventive treatments and education for kids in a comfortable environment.",
      icon: "Baby",
      featured: false
    },
    {
      id: 8,
      title: "Oral Surgery",
      description: "Wisdom tooth removal and complex extractions. Safe surgical procedures with proper pain management and care.",
      icon: "Scissors",
      featured: false
    }
  ];

  return (
    <div className="services-page">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Our Dental Services</h1>
          <p className="page-subtitle">
            Comprehensive dental care with state-of-the-art technology and experienced professionals
          </p>
        </div>
      </section>

      <section className="services-detail-section">
        <div className="container">
          <div className="services-detail-grid">
            {allServices.map((service) => (
              <Card key={service.id} className={`service-detail-card ${service.featured ? 'featured' : ''}`}>
                <CardHeader>
                  <div className="service-detail-icon-wrapper">
                    <IconComponent iconName={service.icon} className="service-detail-icon" />
                  </div>
                  {service.featured && <span className="featured-badge">Popular</span>}
                  <CardTitle className="service-detail-title">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="service-detail-description">
                    {service.description}
                  </CardDescription>
                  <div className="service-benefits">
                    <h4 className="benefits-title">Benefits:</h4>
                    <ul className="benefits-list">
                      <li>Professional and experienced care</li>
                      <li>Advanced technology and techniques</li>
                      <li>Minimal discomfort with painless protocols</li>
                    </ul>
                  </div>
                  <a href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}>
                    <Button className="service-cta">
                      <Phone className="button-icon" />
                      Call to Schedule
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cta-section">
        <div className="container">
          {/* Visual Trust Section */}
          <div className="services-visual-section">
            <div className="visual-grid">
              <div className="visual-item">
                <img 
                  src={clinicInfo.images.dentistWorking} 
                  alt="Professional dental treatment" 
                  className="visual-image"
                />
                <div className="visual-overlay">
                  <h3>Expert Care</h3>
                </div>
              </div>
              <div className="visual-item">
                <img 
                  src={clinicInfo.images.beautifulSmile} 
                  alt="Beautiful smile results" 
                  className="visual-image"
                />
                <div className="visual-overlay">
                  <h3>Beautiful Results</h3>
                </div>
              </div>
              <div className="visual-item">
                <img 
                  src={clinicInfo.images.happyPatient} 
                  alt="Happy satisfied patient" 
                  className="visual-image"
                />
                <div className="visual-overlay">
                  <h3>Happy Patients</h3>
                </div>
              </div>
            </div>
          </div>
          
          <div className="cta-content">
            <h2 className="cta-title">Not Sure Which Service You Need?</h2>
            <p className="cta-subtitle">Call us for a consultation and we'll guide you to the right treatment</p>
            <a href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}>
              <Button className="cta-button">
                <Phone className="button-icon" />
                Call Now: {clinicInfo.phone}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
