export default function FAQPage() {
  const faqs = [
    {
      question: "How long does delivery take after purchase?",
      answer: "Delivery is fully automated and instant. As soon as your payment is confirmed, the account credentials will be available immediately in your User Dashboard under 'Purchased listings'."
    },
    {
      question: "Are these accounts safe to use?",
      answer: "Yes. Every account we sell is strictly verified. Since we are the sole provider and do not allow third-party sellers, we guarantee the safety and legitimacy of every asset on our store."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We currently accept all major credit cards and popular cryptocurrency payments for your privacy and convenience."
    },
    {
      question: "Do you offer refunds?",
      answer: "Due to the digital nature of our products, all sales are final once credentials have been viewed. However, if an account is demonstrably not as described at the time of delivery, our support team will issue a replacement."
    },
    {
      question: "Can I change the account details after purchase?",
      answer: "Absolutely. Once purchased, you are the sole owner of the account. We strongly recommend changing the password and linking your own recovery methods immediately."
    }
  ];

  return (
    <div className="mx-auto max-w-3xl py-16 px-4 sm:px-6 lg:px-8 w-full">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Frequently Asked Questions</h1>
      <p className="text-lg text-slate-600 mb-12">
        Everything you need to know about purchasing and managing your accounts.
      </p>
      
      <div className="space-y-8">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b border-slate-200 pb-8">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">{faq.question}</h3>
            <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-16 rounded-2xl bg-blue-50 p-8 text-center">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Still have questions?</h3>
        <p className="text-slate-600 mb-6">We're here to help you with whatever you need.</p>
        <a href="/contact" className="inline-block rounded-md bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500">
          Contact Support
        </a>
      </div>
    </div>
  );
}
