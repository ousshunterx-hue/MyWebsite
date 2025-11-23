import QRGenerator from "@/components/QRGenerator";
import { Sparkles, Zap, Shield } from "lucide-react";

const Index = () => {
  return (
    <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h1 className="font-display font-bold text-5xl md:text-6xl mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Free QR Code Generator
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Create professional, customizable QR codes in seconds. No registration required, completely free forever.
              </p>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
              <div className="flex flex-col items-center text-center p-6 rounded-xl bg-card shadow-[var(--shadow-subtle)] transition-transform hover:scale-105">
                <div className="p-3 rounded-full bg-primary/10 mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">Lightning Fast</h3>
                <p className="text-sm text-muted-foreground">
                  Generate QR codes instantly with our optimized tool
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6 rounded-xl bg-card shadow-[var(--shadow-subtle)] transition-transform hover:scale-105">
                <div className="p-3 rounded-full bg-accent/10 mb-4">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">Fully Customizable</h3>
                <p className="text-sm text-muted-foreground">
                  Choose colors, sizes, and styles to match your brand
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6 rounded-xl bg-card shadow-[var(--shadow-subtle)] transition-transform hover:scale-105">
                <div className="p-3 rounded-full bg-primary/10 mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">100% Private</h3>
                <p className="text-sm text-muted-foreground">
                  All processing happens in your browser, no data stored
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* QR Generator Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <QRGenerator />
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-display font-bold text-3xl text-center mb-8">
              Why Use QR Codes?
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-display font-semibold text-xl">For Business</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Share your website or social media instantly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Add to business cards, flyers, and marketing materials</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Track engagement with customer analytics</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="font-display font-semibold text-xl">For Personal Use</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Share WiFi passwords with guests</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Create digital contact cards</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Link to your portfolio or resume</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
  );
};

export default Index;
