import React from "react";
import Accordions from "@/src/components/Accordions";
import Heading from "@/src/components/Heading";

const faqs = [
  {
    question: "What is the purpose of this app?",
    answer: "This app helps users track their fitness progress, manage workouts, and stay motivated with personalized plans."
  },
  {
    question: "How do I create an account?",
    answer: "You can create an account by clicking the 'Sign Up' button on the homepage and providing your email and password."
  },
  {
    question: "Can I sync my progress across devices?",
    answer: "Yes, your data is stored in the cloud, allowing you to access your progress on any device when you log in."
  },
  {
    question: "Is there a free trial available?",
    answer: "Absolutely! We offer a 7-day free trial so you can explore all the features before committing."
  },
  {
    question: "Who do I contact for support?",
    answer: "You can reach out to our support team via the contact form in the app or by emailing support@fitnessapp.com."
  },
];


const FaqSection: React.FC = () => {

  return (
    <section className="w-full my-20" data-testid="faq-section">
      <div className="w-full max-w-[1346px] mx-auto px-4">
        <div className="w-full px-4 bg-[#082632] md:px-6 lg:px-20 rounded-2xl py-10 flex flex-col gap-10 lg:gap-16">
          <Heading type="h2" text="Frequently Asked Questions" className="!text-white/90"/>
          <div>
            {faqs?.map((node, index) => (
              <Accordions key={index} {...node} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;

