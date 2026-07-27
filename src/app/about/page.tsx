export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl py-16 px-4 sm:px-6 lg:px-8 w-full">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-8">About Us</h1>
      
      <div className="prose prose-slate prose-lg">
        <p className="text-slate-600 leading-relaxed mb-6">
          Welcome to DigitalMarket, the premier destination for high-quality, verified digital accounts. 
          Our mission is to provide a seamless, secure, and instant delivery experience for users looking 
          to access premium digital assets without the hassle.
        </p>
        
        <h2 className="text-2xl font-semibold text-slate-900 mt-12 mb-4">Our Guarantee</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Every account listed on our platform is thoroughly vetted and tested by our internal team. 
          We guarantee that all purchases are legitimate, secure, and ready for immediate use upon payment. 
          There are no third-party sellers here—you are dealing directly with us, ensuring top-tier quality control.
        </p>

        <h2 className="text-2xl font-semibold text-slate-900 mt-12 mb-4">Why Choose Us?</h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-6">
          <li><strong>Instant Delivery:</strong> Get access to your purchased accounts immediately after checkout.</li>
          <li><strong>Verified Quality:</strong> 100% manual verification of every asset before it goes live.</li>
          <li><strong>Dedicated Support:</strong> Our team is here to assist you with any questions or issues.</li>
          <li><strong>Secure Transactions:</strong> Industry-leading encryption keeps your payment data safe.</li>
        </ul>
      </div>
    </div>
  );
}
