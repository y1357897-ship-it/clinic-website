import React, { useState } from 'react';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import { clinicInfo } from '../data/mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
    callbackTime: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock form submission
    console.log('Form submitted:', formData);
    
    // Show success message
    toast.success('Callback request submitted! We will contact you soon.');
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      message: '',
      callbackTime: ''
    });
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">
            Get in touch with us for appointments or inquiries
          </p>
        </div>
      </section>

      <section className="contact-content-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info-side">
              <h2 className="contact-info-title">Get In Touch</h2>
              <p className="contact-info-text">
                We're here to help with all your dental care needs. Reach out to us through any of the following methods.
              </p>
              
              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="info-icon-wrapper">
                    <Phone className="info-icon" />
                  </div>
                  <div>
                    <h4 className="info-label">Phone</h4>
                    <a href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`} className="info-value">
                      {clinicInfo.phone}
                    </a>
                    <p className="info-note">Click to call directly</p>
                  </div>
                </div>
                
                <div className="contact-info-item">
                  <div className="info-icon-wrapper">
                    <MapPin className="info-icon" />
                  </div>
                  <div>
                    <h4 className="info-label">Address</h4>
                    <p className="info-value">{clinicInfo.address}</p>
                    <a 
                      href="https://www.google.com/maps/dir//Shop+no+128,+near+Palika+Suvidha+Kendra,+Gole+Market,+New+Delhi,+Delhi+110001" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="info-link"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>
                
                <div className="contact-info-item">
                  <div className="info-icon-wrapper">
                    <Clock className="info-icon" />
                  </div>
                  <div>
                    <h4 className="info-label">Business Hours</h4>
                    <p className="info-value">Monday - Saturday</p>
                    <p className="info-time">{clinicInfo.hours.weekdays}</p>
                    <p className="info-value">Sunday: {clinicInfo.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-side">
              <div className="form-card">
                <h3 className="form-title">Request a Callback</h3>
                <p className="form-subtitle">Fill out the form and we'll get back to you shortly</p>
                
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div className="form-group">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div className="form-group">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email (optional)"
                    />
                  </div>
                  
                  <div className="form-group">
                    <Label htmlFor="service">Service Interested In</Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) => setFormData({ ...formData, service: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="root-canal">Root Canal Treatment</SelectItem>
                        <SelectItem value="implants">Dental Implants</SelectItem>
                        <SelectItem value="cosmetic">Cosmetic Dentistry</SelectItem>
                        <SelectItem value="general">General Dentistry</SelectItem>
                        <SelectItem value="orthodontics">Orthodontics</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="form-group">
                    <Label htmlFor="callbackTime">Preferred Callback Time</Label>
                    <Select
                      value={formData.callbackTime}
                      onValueChange={(value) => setFormData({ ...formData, callbackTime: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select preferred time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                        <SelectItem value="afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                        <SelectItem value="evening">Evening (4 PM - 7:30 PM)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="form-group">
                    <Label htmlFor="message">Message / Query</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your dental concerns or questions"
                      rows={4}
                    />
                  </div>
                  
                  <Button type="submit" className="submit-button">
                    Request Callback
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2 className="section-title">Find Us Here</h2>
          <div className="map-wrapper">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.9876!2d77.2167!3d28.6289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37d6b6e6e7%3A0x7c6c5e5e5e5e5e5e!2sGole%20Market%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pearl White Dental Clinic Location"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
