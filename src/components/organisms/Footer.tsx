const Footer = () => {
  return (
    <footer className="bg-teal-700 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-lg font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-white/90">
            <li>Support</li>
            <li>Knowledge base</li>
            <li>Legal Inquiries</li>
            <li>Status</li>
            <li>Videos</li>
            <li>Blog</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-white/90">
            <li>About us</li>
            <li>Investors</li>
            <li>Careers</li>
            <li>Contact Us</li>
            <li>Brand guidelines</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Subscribe to TIRNU</h3>
          <p className="text-white/90 leading-relaxed">
            Sign up to receive our newsletter with updates about your wallet.
          </p>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
