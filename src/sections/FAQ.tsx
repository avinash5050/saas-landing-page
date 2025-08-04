'use client';

import { useState } from 'react';

const faqs = [
  {
    question: "What is your pricing model?",
    answer:
      "We offer flexible pricing tiers depending on your usage and team size. You can start with our free tier and upgrade anytime.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes, we offer a 14-day free trial with full access to all features. No credit card required.",
  },
  {
    question: "How secure is my data?",
    answer:
      "We use industry-standard encryption protocols and follow best practices to keep your data safe and private.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Absolutely. You can cancel or change your plan at any time from your account dashboard. No strings attached.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 px-4 md:px-16 bg-gray-50">
      <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white shadow-md rounded-xl">
            <button
              onClick={() => toggle(index)}
              className="w-full px-6 py-4 flex justify-between items-center text-left focus:outline-none"
            >
              <span className="text-lg font-medium">{faq.question}</span>
              <span className="text-2xl text-gray-400">{openIndex === index ? '−' : '+'}</span>
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4 text-gray-600">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
