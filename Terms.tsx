const Terms = () => {
  return (
    <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="font-display font-bold text-4xl mb-8">Terms of Service</h1>
        
        <div className="prose prose-slate max-w-none space-y-6">
          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Acceptance of Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing and using QR Generator, you accept and agree to be bound by the terms and provision 
              of this agreement. If you do not agree to these terms, please do not use our service.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Use of Service</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our QR code generator is provided free of charge for personal and commercial use. You may generate 
              QR codes for any legal purpose. You are responsible for the content you encode in QR codes.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Prohibited Uses</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              You agree not to use our service:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>For any unlawful purpose or in violation of any applicable laws</li>
              <li>To create QR codes containing malicious links or content</li>
              <li>To transmit viruses, malware, or any other harmful code</li>
              <li>To infringe upon intellectual property rights of others</li>
              <li>To harass, abuse, or harm another person</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Intellectual Property</h2>
            <p className="text-muted-foreground leading-relaxed">
              The QR codes you generate using our service belong to you. Our website design, logo, and content 
              are protected by copyright and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Disclaimer of Warranties</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our service is provided "as is" without warranties of any kind, either express or implied. We do 
              not guarantee that the service will be uninterrupted, secure, or error-free.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              In no event shall QR Generator be liable for any indirect, incidental, special, consequential, or 
              punitive damages resulting from your use of or inability to use the service.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Advertising</h2>
            <p className="text-muted-foreground leading-relaxed">
              We display advertisements through Google AdSense to support our free service. By using our website, 
              you agree to the display of these advertisements.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon 
              posting to the website. Your continued use of the service constitutes acceptance of modified terms.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about these Terms of Service, please contact us through our contact page.
            </p>
          </section>

          <p className="text-sm text-muted-foreground mt-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </main>
  );
};

export default Terms;
