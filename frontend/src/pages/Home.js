import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import { clinicInfo, keyFeatures, topServices, testimonials, whyChooseUs } from '../data/mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const IconComponent = ({ iconName, className }) => {
    const Icon = Icons[iconName];
    return Icon ? <Icon className={className} /> : null;
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section !shadow-md !bg-[rgba(255,255,255,0)]" style={{
        backgroundImage: `linear-gradient(135deg, rgba(240, 247, 255, 0.95) 0%, rgba(232, 241, 252, 0.95) 100%), url(${clinicInfo.images.hero})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="hero-content !opacity-[87%] !bg-[#D3DCE5]">
          <div className="hero-badge">
            <span>CGHS Empaneled</span>
            <span className="separator">|</span>
            <span className="rating">
              <Star className="star-icon" fill="currentColor" />
              {clinicInfo.rating} Rated
            </span>
            <span className="separator">|</span>
            <span>Painless Treatments</span>
          </div>
          
          <h1 className="hero-title">{clinicInfo.name}</h1>
          <p className="hero-subtitle">{clinicInfo.tagline}</p>
          
          <div className="hero-cta-group">
            <a href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}>
              <Button className="primary-cta">
                <Phone className="cta-icon" />
                Call for Appointment: {clinicInfo.phone}
              </Button>
            </a>
            <Link to="/contact">
              <Button variant="outline" className="secondary-cta">
                Request Callback
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {keyFeatures.map((feature) =>
            <div key={feature.id} className="feature-card">
                <div className="feature-icon-wrapper">
                  <IconComponent iconName={feature.icon} className="feature-icon" />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Dental Services</h2>
            <p className="section-subtitle">Comprehensive dental care with advanced technology and expert professionals</p>
          </div>
          
          <div className="services-grid">
            {topServices.map((service) =>
            <Card key={service.id} className="service-card">
                <CardHeader>
                  <div className="service-icon-wrapper">
                    <IconComponent iconName={service.icon} className="service-icon" />
                  </div>
                  <CardTitle className="service-title">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="service-description">
                    {service.description}
                  </CardDescription>
                  <Link to="/services">
                    <Button variant="link" className="service-link">
                      Learn More →
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Pearl White Dental Clinic?</h2>
          </div>
          
          <div className="why-choose-grid">
            {whyChooseUs.map((reason) =>
            <div key={reason.id} className="why-choose-card">
                <IconComponent iconName={reason.icon} className="why-icon" />
                <h4 className="why-title">{reason.title}</h4>
                <p className="why-description">{reason.description}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Our Patients Say</h2>
            <p className="section-subtitle">Real experiences from {clinicInfo.reviewCount}+ satisfied patients</p>
          </div>
          
          <div className="testimonial-carousel">
            <button onClick={prevTestimonial} className="carousel-button prev">
              <ChevronLeft />
            </button>
            
            <div className="testimonial-content">
              <div className="testimonial-stars">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) =>
                <Star key={i} className="star-filled" fill="currentColor" />
                )}
              </div>
              <p className="testimonial-text">"{testimonials[currentTestimonial].text}"</p>
              <div className="testimonial-author">
                <p className="author-name">{testimonials[currentTestimonial].name}</p>
                <p className="author-date">{testimonials[currentTestimonial].date}</p>
              </div>
            </div>
            
            <button onClick={nextTestimonial} className="carousel-button next">
              <ChevronRight />
            </button>
          </div>
          
          <div className="carousel-dots">
            {testimonials.map((_, index) =>
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`dot ${index === currentTestimonial ? 'active' : ''}`} />

            )}
          </div>
        </div>
      </section>

      {/* Location & Hours Section */}
      <section className="location-section">
        <div className="container">
          <div className="location-grid">
            <div className="location-info">
              <h2 className="section-title">Visit Our Clinic</h2>
              
              <div className="info-item">
                <MapPin className="info-icon" />
                <div>
                  <h4 className="info-title">Address</h4>
                  <p className="info-text">{clinicInfo.address}</p>
                </div>
              </div>
              
              <div className="info-item">
                <Phone className="info-icon" />
                <div>
                  <h4 className="info-title">Phone</h4>
                  <a href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`} className="info-link">
                    {clinicInfo.phone}
                  </a>
                </div>
              </div>
              
              <div className="info-item">
                <Clock className="info-icon" />
                <div>
                  <h4 className="info-title">Hours</h4>
                  <p className="info-text">Mon - Sat: {clinicInfo.hours.weekdays}</p>
                  <p className="info-text">Sunday: {clinicInfo.hours.sunday}</p>
                </div>
              </div>
              
              <a href="https://www.google.com/maps/dir//Shop+no+128,+near+Palika+Suvidha+Kendra,+Gole+Market,+New+Delhi,+Delhi+110001" target="_blank" rel="noopener noreferrer">
                <Button className="directions-button">
                  Get Directions
                </Button>
              </a>
            </div>
            
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.9876!2d77.2167!3d28.6289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37d6b6e6e7%3A0x7c6c5e5e5e5e5e5e!2sGole%20Market%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pearl White Dental Clinic Location" />

            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="final-cta-section">
        <div className="container">
          <h2 className="final-cta-title">Ready to Transform Your Smile?</h2>
          <p className="final-cta-subtitle">Schedule your appointment today for professional dental care</p>
          <a href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}>
            <Button className="final-cta-button">
              <Phone className="cta-icon" />
              Call Us Now: {clinicInfo.phone}
            </Button>
          </a>
        </div>
      </section>
    </div>);

};

export default Home;