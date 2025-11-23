const Privacy = () => {
  return (
    <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="font-display font-bold text-4xl mb-8">Privacy Policy</h1>
        
        <div className="prose prose-slate max-w-none space-y-6">
          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              Welcome to QR Generator. We respect your privacy and are committed to protecting your personal data. 
              This privacy policy will inform you about how we handle your data when you visit our website.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Data Collection</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our QR code generator operates entirely in your browser. We do not collect, store, or transmit 
              any of the data you enter to generate QR codes. All QR code generation happens locally on your device.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Analytics</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may use Google Analytics and Google AdSense to understand how visitors use our site. 
              These services may collect information such as your IP address, browser type, and pages visited. 
              This information is used solely to improve our service.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Cookies</h2>
            <p className="text-muted-foreground leading-relaxed">
              We use cookies for advertising purposes through Google AdSense. These cookies help us deliver 
              relevant advertisements. You can control cookie preferences through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Third-Party Services</h2>
            <p className="text-muted-foreground leading-relaxed">
              We use Google AdSense to display advertisements. Google may use cookies to serve ads based on 
              your prior visits to our website or other websites. You can opt out of personalized advertising 
              by visiting Google's Ads Settings.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Your Rights</h2>
            <p className="text-muted-foreground leading-relaxed">
              You have the right to access, correct, or delete your personal information. Since we don't store 
              QR code data, there's nothing to delete in that regard. For analytics data, you can use browser 
              settings or opt-out mechanisms provided by Google.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Changes to This Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this privacy policy from time to time. We will notify you of any changes by posting 
              the new privacy policy on this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-2xl mb-4">Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about this privacy policy, please contact us through our contact page.
            </p>
          </section>

          <p className="text-sm text-muted-foreground mt-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </main>
  );
};

export default Privacy;
