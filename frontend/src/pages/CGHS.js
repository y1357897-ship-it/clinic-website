import React from 'react';
import { Phone, FileCheck, Shield, ClipboardList } from 'lucide-react';
import { clinicInfo } from '../data/mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

const CGHS = () => {
  return (
    <div className="cghs-page">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">CGHS Panel</h1>
          <p className="page-subtitle">
            Proud to be a CGHS empaneled dental clinic serving central government employees
          </p>
        </div>
      </section>

      <section className="cghs-info-section">
        <div className="container">
          <Card className="cghs-main-card">
            <CardHeader>
              <Shield className="cghs-main-icon" />
              <CardTitle className="cghs-main-title">What is CGHS?</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="cghs-description">
                Central Government Health Scheme (CGHS) is a comprehensive healthcare scheme for central government employees and their dependents. It provides quality medical care through empaneled hospitals and clinics across India.
              </CardDescription>
              <CardDescription className="cghs-description">
                As a CGHS empaneled dental clinic, Pearl White Dental Clinic is authorized to provide dental treatments to CGHS beneficiaries, making quality dental care more accessible and affordable.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="benefits-section">
        <div className="container">
          <h2 className="section-title">Benefits for CGHS Beneficiaries</h2>
          <div className="benefits-grid">
            <Card className="benefit-card">
              <CardHeader>
                <FileCheck className="benefit-icon" />
                <CardTitle>Comprehensive Coverage</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Access a wide range of dental treatments covered under CGHS, from routine checkups to specialized procedures.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="benefit-card">
              <CardHeader>
                <Shield className="benefit-icon" />
                <CardTitle>Quality Care</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Receive the same high-quality dental care with no compromise. All CGHS patients get our full professional attention.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="benefit-card">
              <CardHeader>
                <ClipboardList className="benefit-icon" />
                <CardTitle>Simplified Process</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Streamlined paperwork and billing procedures make availing CGHS benefits easy and hassle-free.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="services-covered-section">
        <div className="container">
          <h2 className="section-title">Dental Services Covered Under CGHS</h2>
          <div className="services-list">
            <ul className="covered-services">
              <li>Routine dental checkups and consultations</li>
              <li>Dental cleanings and preventive care</li>
              <li>Tooth extractions (simple and surgical)</li>
              <li>Dental fillings and restorations</li>
              <li>Root canal treatment (as per CGHS guidelines)</li>
              <li>Dentures and dental prosthetics</li>
              <li>Oral surgery procedures</li>
              <li>Emergency dental care</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="how-to-avail-section">
        <div className="container">
          <h2 className="section-title">How to Avail CGHS Benefits at Our Clinic</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3 className="step-title">Bring Your CGHS Card</h3>
              <p className="step-description">
                Carry your valid CGHS card and identification documents when visiting our clinic.
              </p>
            </div>
            
            <div className="step-card">
              <div className="step-number">2</div>
              <h3 className="step-title">Verification</h3>
              <p className="step-description">
                Our staff will verify your CGHS eligibility and check the documents.
              </p>
            </div>
            
            <div className="step-card">
              <div className="step-number">3</div>
              <h3 className="step-title">Consultation</h3>
              <p className="step-description">
                Receive professional consultation and treatment plan from our experienced dentists.
              </p>
            </div>
            
            <div className="step-card">
              <div className="step-number">4</div>
              <h3 className="step-title">Treatment & Billing</h3>
              <p className="step-description">
                We'll handle the CGHS billing and paperwork while you receive quality dental care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="documents-section">
        <div className="container">
          <Card className="documents-card">
            <CardHeader>
              <CardTitle>Required Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="documents-list">
                <li>Valid CGHS Card</li>
                <li>Government ID proof (Aadhaar, PAN, etc.)</li>
                <li>Referral from CGHS wellness center (if required)</li>
                <li>Any previous dental records or prescriptions</li>
              </ul>
              <p className="documents-note">
                Note: Please check with our staff for specific documentation requirements based on your treatment.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="why-choose-section">
        <div className="container">
          <h2 className="section-title">Why Choose Our CGHS Empaneled Clinic?</h2>
          <div className="why-choose-content">
            <div className="why-item">
              <h3 className="why-title">Quality Without Compromise</h3>
              <p className="why-text">
                CGHS patients receive the same high-quality care as all our patients. We believe everyone deserves the best dental treatment.
              </p>
            </div>
            
            <div className="why-item">
              <h3 className="why-title">Experienced with CGHS Procedures</h3>
              <p className="why-text">
                Our staff is well-versed in CGHS protocols and paperwork, ensuring a smooth and hassle-free experience for you.
              </p>
            </div>
            
            <div className="why-item">
              <h3 className="why-title">Convenient Location</h3>
              <p className="why-text">
                Located in Gole Market, New Delhi, we are easily accessible for government employees working in central Delhi.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Have Questions About CGHS?</h2>
          <p className="cta-subtitle">Call us to learn more about availing CGHS benefits at our clinic</p>
          <a href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}>
            <Button className="cta-button">
              <Phone className="button-icon" />
              Call Now: {clinicInfo.phone}
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default CGHS;
