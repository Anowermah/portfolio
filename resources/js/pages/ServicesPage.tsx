import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileFloatingBar from "@/components/MobileFloatingBar";
import ScrollToTop from "@/components/ScrollToTop";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import { Layers, Sparkles, ArrowRight, ArrowLeft, Calculator, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pb-24 md:pb-0">
      <Navigation />

      {/* Page Header */}
      <section className="pt-24 pb-10 sm:pt-32 sm:pb-14 gradient-hero relative overflow-hidden border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-4xl">
          <div className="mb-4 flex items-center justify-center">
            <Link 
              to="/" 
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors py-1 px-3 rounded-full bg-card/60 border border-border"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>হোমে ফিরে যান</span>
            </Link>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-2.5">
            <Layers className="w-3.5 h-3.5 text-primary" />
            <span>সেবা ও দক্ষতা</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-2 sm:mb-3">
            সেবা ও <span className="text-gradient">দক্ষতা</span>
          </h1>

          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            আপনার বিজনেসের জন্য নির্ভরযোগ্য ও আধুনিক ডিজিটাল সমাধান।
          </p>
        </div>
      </section>

      {/* Full Services Section */}
      <Services />

      {/* Full Skills & Technologies Section */}
      <Skills />

      {/* Pricing Hub Bridge CTA */}
      <section className="py-10 bg-muted/20 border-t border-border/60">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-card border border-primary/25 shadow-md flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left relative overflow-hidden">
            <div className="space-y-1.5 max-w-lg">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 px-2.5 py-0.5 rounded-full bg-emerald-500/10">
                <Calculator className="w-3 h-3" /> প্যাকেজ ও রেট চার্ট
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                কাজের মূল্য তালিকা ও প্যাকেজ
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                বাজেট অনুযায়ী উপযুক্ত প্যাকেজ নির্বাচন করুন।
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full md:w-auto shrink-0">
              <Button asChild variant="outline" size="default" className="rounded-xl gap-2 w-full sm:w-auto text-xs sm:text-sm font-semibold">
                <Link to="/contact">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  <span>আলোচনা</span>
                </Link>
              </Button>
              <Button asChild variant="hero" size="default" className="rounded-xl gap-2 w-full sm:w-auto text-xs sm:text-sm font-semibold shadow-sm bg-emerald-600 hover:bg-emerald-700 text-white">
                <Link to="/pricelist">
                  <Calculator className="w-4 h-4" />
                  <span>প্রাইস লিস্ট</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MobileFloatingBar />
      <ScrollToTop />
    </div>
  );
};

export default ServicesPage;
