import React, { useState } from 'react';

interface FAQProps {
    onBack: () => void;
}

const faqData = [
    {
        question: "How do I book a ticket?",
        answer: "To book a ticket, simply enter your departure and destination locations, select your travel date and preferred mode of transport on the main search page. Click 'Search', choose a suitable trip from the results, select your seats, and proceed to provide passenger details to confirm your booking."
    },
    {
        question: "What payment methods do you accept?",
        answer: "Currently, this is a demonstration application and does not process real payments. In a production environment, we would accept all major credit cards, debit cards, and popular digital wallets."
    },
    {
        question: "Can I cancel my ticket? What is the refund policy?",
        answer: "Yes, you can cancel your ticket through the 'Find My Booking' section. Enter your booking ID or passenger name to find your trip, then click the 'Cancel' button. Refund policies vary depending on the operator and how far in advance the cancellation is made. Please note that cancellation charges may apply."
    },
    {
        question: "How do I find my booking details after booking?",
        answer: "You can retrieve your booking details anytime by using the 'Find My Booking' link on the home page. You will need your booking ID (which you receive upon confirmation) or the full passenger name used for the booking."
    },
    {
        question: "Do I need to print my ticket?",
        answer: "While printing your ticket is an option, it is not mandatory. You can show the e-ticket on your mobile device at the time of boarding. After booking, you have the option to print the ticket from the confirmation screen or later from the 'Find My Booking' page."
    },
    {
        question: "What should I do if my bus/train/flight is delayed or cancelled?",
        answer: "In case of delays or cancellations, you will be notified via the email address provided during booking. Our customer support team will assist you with rebooking on an alternative service or processing a full refund, as per the operator's policy."
    }
];

const ChevronIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 text-indigo-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);

const FAQItem: React.FC<{ faq: { question: string; answer: string; }, isOpen: boolean, onClick: () => void }> = ({ faq, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-700">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left py-4 px-2 hover:bg-gray-700/50 rounded-md focus:outline-none focus-visible:ring focus-visible:ring-indigo-500 focus-visible:ring-opacity-75"
                aria-expanded={isOpen}
            >
                <span className="text-lg font-medium text-white">{faq.question}</span>
                <ChevronIcon isOpen={isOpen} />
            </button>
            <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                 <div className="pt-2 pb-4 px-2 text-gray-300">
                    {faq.answer}
                </div>
            </div>
        </div>
    );
};

const FAQ: React.FC<FAQProps> = ({ onBack }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="flex items-center mb-6">
                <button onClick={onBack} className="flex items-center text-indigo-400 hover:text-indigo-300 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Back to Main Search
                </button>
            </div>
            <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Frequently Asked Questions</h2>
                <p className="mt-2 text-lg text-gray-400">Find answers to common questions about our services.</p>
            </div>
            <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                {faqData.map((faq, index) => (
                    <FAQItem
                        key={index}
                        faq={faq}
                        isOpen={openIndex === index}
                        onClick={() => handleToggle(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default FAQ;
