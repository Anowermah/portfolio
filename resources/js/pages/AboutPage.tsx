import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileFloatingBar from "@/components/MobileFloatingBar";
import ScrollToTop from "@/components/ScrollToTop";
import About from "@/components/About";
import Experience from "@/components/Experience";
import { User, Sparkles, ArrowRight, ArrowLeft, FolderKanban, Calculator, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const AboutPage = () => {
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
            <User className="w-3.5 h-3.5 text-primary" />
            <span>পরিচিতি ও লক্ষ্য</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-2 sm:mb-3">
            পরিচিতি ও <span className="text-gradient">লক্ষ্য</span>
          </h1>

          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            ক্লিন কোড ও নান্দনিক ডিজাইনে আধুনিক ডিজিটাল সমাধান।
          </p>
        </div>
      </section>

      {/* Full Biography & Story Section */}
      <About />

      {/* Full Professional Experience Timeline */}
      <Experience />

      {/* Relationship CTA Section */}
      <section className="py-10 bg-muted/20 border-t border-border/60">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-card border border-border shadow-md flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
            <div className="space-y-1.5 max-w-lg">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary px-2.5 py-0.5 rounded-full bg-primary/10">
                <Sparkles className="w-3 h-3" /> প্রজেক্ট ও মূল্য তালিকা
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                কাজের নমুনা দেখতে চান?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                সম্পন্ন করা লাইভ প্রজেক্ট ও প্যাকেজসমূহ দেখুন।
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full md:w-auto shrink-0">
              <Button asChild variant="outline" size="default" className="rounded-xl gap-2 w-full sm:w-auto text-xs sm:text-sm font-semibold">
                <Link to="/projects">
                  <FolderKanban className="w-4 h-4 text-primary" />
                  <span>পোর্টফোলিও</span>
                </Link>
              </Button>
              <Button asChild variant="hero" size="default" className="rounded-xl gap-2 w-full sm:w-auto text-xs sm:text-sm font-semibold shadow-sm">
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

export default AboutPage;
