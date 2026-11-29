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

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-2.5">
            <FolderKanban className="w-3.5 h-3.5 text-primary" />
            <span>প্রজেক্ট পোর্টফোলিও</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-2 sm:mb-3">
            কাজের <span className="text-gradient">নমুনা ও প্রজেক্ট</span>
          </h1>

          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            ওয়েব, ব্র্যান্ডিং ও ভিডিও এডিটিং এর বাস্তবায়িত কিছু লাইভ প্রজেক্ট।
          </p>
        </div>
      </section>

      {/* Full Projects Showcase */}
      <Projects />

      {/* Full Client Testimonials */}
      <Testimonials />

      {/* Project Order CTA Bridge */}
      <section className="py-10 bg-muted/20 border-t border-border/60">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-card border border-border shadow-md flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
            <div className="space-y-1.5 max-w-lg">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary px-2.5 py-0.5 rounded-full bg-primary/10">
                <Sparkles className="w-3 h-3" /> নতুন প্রজেক্ট
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                নতুন কোনো পরিকল্পনা আছে?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                আপনার আইডিয়া বাস্তবায়নে আজই আলোচনা করুন বা প্যাকেজ বেছে নিন।
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full md:w-auto shrink-0">
              <Button asChild variant="outline" size="default" className="rounded-xl gap-2 w-full sm:w-auto text-xs sm:text-sm font-semibold">
                <Link to="/contact">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  <span>আলোচনা</span>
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

export default ProjectsPage;
