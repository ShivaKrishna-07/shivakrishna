"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

import ContactForm, { type ContactFormValues } from "@/components/contact-form/contact-form";
import ContactMailToast, { type MailSentToastState } from "@/components/contact-form/contact-mail-toast";

export default function ContactSection() {
  const [isSending, setIsSending] = useState(false);
  const [toastState, setToastState] = useState<MailSentToastState>({
    type: null,
    value: false,
    message: "",
  });

  const handleSubmit = async (values: ContactFormValues) => {
    setIsSending(true);
    try {
      const response = await fetch("https://formsubmit.co/ajax/shivakrishna6032@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, _subject: "Portfolio contact message" }),
      });

      if (!response.ok) throw new Error("Message could not be sent");
      setToastState({ type: "success", value: true, message: "Your message is on its way. Thanks for reaching out." });
    } catch {
      setToastState({
        type: "failure",
        value: true,
        message: "Couldn’t send that just now. Please use the email link instead.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <section id="contact" className="contact-section scroll-mt-28 px-6 py-24 sm:px-14 md:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="contact-frame">
            <aside className="contact-intro">
              <div className="contact-intro-main">
                <h2>Let’s<br /><em>connect.</em></h2>
                <p className="contact-description">From a role or freelance brief to a collaboration, a question, or a simple hello—my inbox is open.</p>
              </div>
              <div className="contact-details">
                <a className="contact-email-link" href="mailto:shivakrishna6032@gmail.com">
                  <span className="contact-detail-icon"><Mail size={17} /></span>
                  <span><small>EMAIL ME DIRECTLY</small><strong>shivakrishna6032@gmail.com</strong></span>
                  <ArrowUpRight size={18} />
                </a>
                <div className="contact-location"><MapPin size={15} /><span>Hyderabad, India</span><span className="contact-local-time">IST · UTC+5:30</span></div>
              </div>
            </aside>

            <div className="contact-form-side">
              <div className="contact-form-intro">
                <span className="contact-form-intro-icon" aria-hidden="true"><Mail size={19} /></span>
                <div>
                  <p className="contact-form-kicker">SEND A MESSAGE</p>
                  <h3>What brings you here?</h3>
                  <p className="contact-form-support">Share a little context and I’ll get back to you directly.</p>
                </div>
              </div>
              <ContactForm isSubmitting={isSending} handleSubmit={handleSubmit} />
            </div>
          </div>
        </div>
      </section>
      <ContactMailToast toastState={toastState} showToast={setToastState} />
    </>
  );
}
