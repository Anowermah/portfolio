import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileFloatingBar from "@/components/MobileFloatingBar";
import ScrollToTop from "@/components/ScrollToTop";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import { FolderKanban, Sparkles, ArrowRight, ArrowLeft, Calculator, MessageSquare, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProjectsPage = () => {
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
            <FolderKanban className="w-4 h-4 text-primary" />
            <span>সফল প্রজেক্ট পোর্টফোলিও</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-3 sm:mb-4">
            আমার কাজের <span className="text-gradient">নমুনা ও প্রজেক্টসমূহ</span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            ওয়েব ডেভেলপমেন্ট, আধুনিক ই-কমার্স, গ্রাফিক্স ডিজাইন এবং ভিডিও এডিটিং এর বিভিন্ন লাইভ প্রজেক্টের নমুনা। প্রতিটি প্রজেক্ট ক্লায়েন্টের চাহিদা অনুযায়ী নিখুঁতভাবে তৈরি।
          </p>
        </div>
      </section>

      {/* Full Projects Showcase */}
      <Projects />

      {/* Full Client Testimonials */}
      <Testimonials />

      {/* Project Order CTA Bridge */}
      <section className="py-12 bg-muted/20 border-t border-border/60">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="p-6 sm:p-10 rounded-3xl bg-card border border-border shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary px-3 py-1 rounded-full bg-primary/10">
                <Sparkles className="w-3.5 h-3.5" /> নতুন প্রজেক্ট শুরু করুন
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                আপনার ব্যবসার জন্যও এমন প্রজেক্ট তৈরি করাতে চান?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                আপনার আইডিয়াকে একটি আকর্ষণীয় ও উচ্চ-মানের ডিজিটাল প্ল্যাটফর্মে রূপান্তর করতে আজই যোগাযোগ করুন অথবা রেট চার্ট দেখে সরাসরি রিকোয়েস্ট পাঠান।
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
              <Button asChild variant="outline" size="lg" className="rounded-xl gap-2 w-full sm:w-auto text-xs sm:text-sm font-bold">
                <Link to="/contact">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  <span>আলোচনা করুন</span>
                </Link>
              </Button>
              <Button asChild variant="hero" size="lg" className="rounded-xl gap-2 w-full sm:w-auto text-xs sm:text-sm font-bold shadow-md">
                <Link to="/pricelist">
                  <Calculator className="w-4 h-4" />
                  <span>কাজের প্রাইস লিস্ট</span>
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

export default ProjectsPage;
