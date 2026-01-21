import React from 'react';
import { FileText, Info, HelpCircle } from 'lucide-react';
import { faqs } from '../data/mock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

const PatientResources = () => {
  return (
    <div className="resources-page">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Patient Resources</h1>
          <p className="page-subtitle">
            Everything you need to know for your dental visit and care
          </p>
        </div>
      </section>

      <section className="before-visit-section">
        <div className="container">
          <h2 className="section-title">Before Your Visit</h2>
          <div className="resources-grid">
            <Card className="resource-card">
              <CardHeader>
                <Info className="resource-icon" />
                <CardTitle>What to Expect</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  <ul className="resource-list">
                    <li>Friendly welcome from our reception staff</li>
                    <li>Brief waiting time in our comfortable waiting area</li>
                    <li>Thorough consultation with our dental professionals</li>
                    <li>Clear explanation of diagnosis and treatment options</li>
                    <li>Transparent discussion about costs and duration</li>
                  </ul>
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="resource-card">
              <CardHeader>
                <FileText className="resource-icon" />
                <CardTitle>What to Bring</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  <ul className="resource-list">
                    <li>Valid ID proof (Aadhaar, Driving License, etc.)</li>
                    <li>CGHS card (if applicable)</li>
                    <li>Previous dental records or X-rays (if any)</li>
                    <li>List of current medications</li>
                    <li>Medical history information</li>
                  </ul>
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="dental-tips-section">
        <div className="container">
          <h2 className="section-title">Dental Care Tips</h2>
          <div className="tips-grid">
            <Card className="tip-card">
              <CardHeader>
                <CardTitle>Daily Oral Hygiene</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="tip-list">
                  <li>Brush twice daily for 2 minutes</li>
                  <li>Use fluoride toothpaste</li>
                  <li>Floss at least once a day</li>
                  <li>Use mouthwash for additional protection</li>
                  <li>Replace toothbrush every 3 months</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="tip-card">
              <CardHeader>
                <CardTitle>When to See a Dentist</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="tip-list">
                  <li>Tooth pain or sensitivity</li>
                  <li>Bleeding or swollen gums</li>
                  <li>Loose teeth</li>
                  <li>Persistent bad breath</li>
                  <li>Jaw pain or clicking</li>
                  <li>Routine checkup every 6 months</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="tip-card">
              <CardHeader>
                <CardTitle>Emergency Dental Care</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="tip-list">
                  <li>Severe tooth pain</li>
                  <li>Broken or knocked-out tooth</li>
                  <li>Dental abscess</li>
                  <li>Uncontrolled bleeding</li>
                  <li>Swelling in face or mouth</li>
                  <li>Call us immediately: 083680 20394</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-content">
            <Accordion type="single" collapsible className="faq-accordion">
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} value={`item-${faq.id}`}>
                  <AccordionTrigger className="faq-question">
                    <HelpCircle className="faq-icon" />
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="faq-answer">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="additional-info-section">
        <div className="container">
          <Card className="info-card">
            <CardHeader>
              <CardTitle>Need More Information?</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                If you have any questions not covered here, please don't hesitate to contact us. Our friendly staff is always ready to help you with any concerns or queries about your dental care.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default PatientResources;
