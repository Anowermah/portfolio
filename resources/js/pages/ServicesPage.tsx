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

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-semibold mb-3">
            <Layers className="w-4 h-4 text-primary" />
            <span>প্রফেশনাল ডিজিটাল সেবা ও প্রযুক্তি</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-3 sm:mb-4">
            আমার <span className="text-gradient">সেবা সমূহ</span> ও দক্ষতা
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            আপনার বিজনেসের প্রসারে আধুনিক, দৃষ্টিনন্দন ও মানসম্মত ডিজিটাল সলিউশন। ক্লিন কোড, আধুনিক আর্কিটেকচার এবং আকর্ষণীয় ভিজ্যুয়াল ডিজাইনের প্রতিশ্রুতি।
          </p>
        </div>
      </section>

      {/* Full Services Section */}
      <Services />

      {/* Full Skills & Technologies Section */}
      <Skills />

      {/* Pricing Hub Bridge CTA */}
      <section className="py-12 bg-muted/20 border-t border-border/60">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="p-6 sm:p-10 rounded-3xl bg-card border border-primary/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left relative overflow-hidden">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10">
                <Calculator className="w-3.5 h-3.5" /> বাজেট ও প্যাকেজ তালিকা
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                কাজের বিস্তারিত মূল্য তালিকা ও রেট দেখতে চান?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                আমাদের প্রতিটি সেবার জন্য নির্দিষ্ট বাজেট-ফ্রেন্ডলি ও স্ট্যান্ডার্ড প্যাকেজ রয়েছে। সরাসরি প্রাইস চার্ট দেখে অনলাইনে রিকোয়েস্ট জমা দিন।
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
              <Button asChild variant="outline" size="lg" className="rounded-xl gap-2 w-full sm:w-auto text-xs sm:text-sm font-bold">
                <Link to="/contact">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  <span>কাস্টম আলোচনা</span>
                </Link>
              </Button>
              <Button asChild variant="hero" size="lg" className="rounded-xl gap-2 w-full sm:w-auto text-xs sm:text-sm font-bold shadow-md bg-emerald-600 hover:bg-emerald-700 text-white">
                <Link to="/pricelist">
                  <Calculator className="w-4 h-4" />
                  <span>প্রাইস লিস্ট ও রিকোয়েস্ট</span>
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
