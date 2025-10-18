import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../css/FAQ.css";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "How do I save my favorite mysteries?",
      answer:
        "Click the heart icon on any mystery card to add it to your wishlist. You can access your saved mysteries anytime from the wishlist section.",
    },
    {
      question: "How often are new mysteries added?",
      answer:
        "We regularly update our database with new unsolved, controversial, and top mysteries to keep your curiosity engaged.",
    },
    {
      question: "Can I submit a mystery to Obscuria?",
      answer:
        "Currently, we do not accept external submissions, but you can suggest ideas via our contact page.",
    },
    {
      question: "Do I need an account to save favorites?",
      answer:
        "No account is required. The wishlist is stored locally in your browser using localStorage.",
    },
    {
      question: "Is the information on Obscuria verified?",
      answer:
        "We research each mystery using credible sources. However, many mysteries are unsolved or speculative, so some content is based on public reports and theories.",
    },
    {
      question: "Can I share mysteries with my friends?",
      answer:
        "Yes! You can copy the URL of any mystery detail page or share screenshots from the website.",
    },
     {
    question: "How do I save my favorite mysteries?",
    answer:
      "Click the heart icon on any mystery card to add it to your wishlist. You can access your saved mysteries anytime from the wishlist section.",
  },
  {
    question: "How often are new mysteries added?",
    answer:
      "We regularly update our database with new unsolved, controversial, and top mysteries to keep your curiosity engaged.",
  },
  {
    question: "Can I submit a mystery to Obscuria?",
    answer:
      "Currently, we do not accept external submissions, but you can suggest ideas via our contact page.",
  },
  {
    question: "Do I need an account to save favorites?",
    answer:
      "No account is required. The wishlist is stored locally in your browser using localStorage.",
  },
  {
    question: "Is the information on Obscuria verified?",
    answer:
      "We research each mystery using credible sources. However, many mysteries are unsolved or speculative, so some content is based on public reports and theories.",
  },
  {
    question: "Can I share mysteries with my friends?",
    answer:
      "Yes! You can copy the URL of any mystery detail page or share screenshots from the website.",
  },
  {
    question: "What should I do if a mystery image is missing?",
    answer:
      "Please contact us via the contact page. We aim to fix any missing or broken images as quickly as possible.",
  },
  {
    question: "Are there age restrictions for using Obscuria?",
    answer:
      "Obscuria is intended for users aged 13 and above. Some mysteries may contain mature content, so parental guidance is recommended for younger audiences.",
  },
  {
    question: "Can I download content from Obscuria?",
    answer:
      "No, downloading content directly from the website is not permitted. You can, however, save favorites in your wishlist for personal reference.",
  },
  {
    question: "How do I report incorrect information?",
    answer:
      "Use the contact form to report errors or misinformation. We strive to maintain accurate and well-researched content.",
  },
  {
    question: "Does Obscuria track my activity?",
    answer:
      "We use cookies and analytics to improve the user experience, but we do not track personal information beyond what you provide voluntarily.",
  },
  {
    question: "How can I stay updated with new mysteries?",
    answer:
      "Subscribe to our newsletter or follow us on social media to receive updates whenever new mysteries are added to the website.",
  },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="faq-hero">
        
        
          <h1 className="hero-title">FAQ</h1>
          <p className="hero-subtitle">
            Find answers to common questions about using Obscuria.
          </p>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div
              className={`faq-card ${activeIndex === index ? "active" : ""}`}
              key={index}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">{faq.question}</div>
              {activeIndex === index && (
                <div className="faq-answer">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default FAQ;
