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

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-semibold mb-3">
            <User className="w-4 h-4 text-primary" />
            <span>আমার সম্পর্কে বিস্তারিত জানুন</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-3 sm:mb-4">
            পরিচিতি ও <span className="text-gradient">কর্মজীবন</span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            প্রযুক্তি ও ক্রিয়েটিভিটির সমন্বয়ে আধুনিক ডিজিটাল সমাধান তৈরিতে আমি নিবেদিত। এখানে আমার গল্প, অভিজ্ঞতা ও লক্ষ্য বিস্তারিত উপস্থাপন করা হয়েছে।
          </p>
        </div>
      </section>

      {/* Full Biography & Story Section */}
      <About />

      {/* Full Professional Experience Timeline */}
      <Experience />

      {/* Relationship CTA Section */}
      <section className="py-12 bg-muted/20 border-t border-border/60">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="p-6 sm:p-10 rounded-3xl bg-card border border-border shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary px-3 py-1 rounded-full bg-primary/10">
                <Sparkles className="w-3.5 h-3.5" /> পরবর্তী পদক্ষেপ
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                আমার করা সফল প্রজেক্টগুলো দেখতে চান?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                বিভিন্ন প্রতিষ্ঠান ও এজেন্সির জন্য তৈরি করা লাইভ ওয়েবসাইট এবং ডিজাইন পোর্টফোলিও দেখুন অথবা সরাসরি কাজের মূল্য তালিকা যাচাই করুন।
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
              <Button asChild variant="outline" size="lg" className="rounded-xl gap-2 w-full sm:w-auto text-xs sm:text-sm font-bold">
                <Link to="/projects">
                  <FolderKanban className="w-4 h-4 text-primary" />
                  <span>প্রজেক্ট পোর্টফোলিও</span>
                </Link>
              </Button>
              <Button asChild variant="hero" size="lg" className="rounded-xl gap-2 w-full sm:w-auto text-xs sm:text-sm font-bold shadow-md">
                <Link to="/pricelist">
                  <Calculator className="w-4 h-4" />
                  <span>প্রাইস ও প্যাকেজ</span>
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
