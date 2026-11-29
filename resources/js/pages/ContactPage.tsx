import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileFloatingBar from "@/components/MobileFloatingBar";
import ScrollToTop from "@/components/ScrollToTop";
import Contact from "@/components/Contact";
import { Phone, Sparkles, ArrowRight, ArrowLeft, MessageCircle, PhoneCall, Mail, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const ContactPage = () => {
  const { settings } = useSiteSettings();
  const contact = settings.contact;

  const rawPhone = contact?.whatsapp || contact?.phone || "8801777028791";
  const cleanPhone = rawPhone.replace(/[^0-9]/g, '');

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent("আসসালামু আলাইকুম! আমি আপনার সাথে একটি প্রজেক্ট নিয়ে কথা বলতে চাই।")}`, '_blank');
  };

  const handleCall = () => {
    window.open(`tel:${contact?.phone || "01777028791"}`, '_self');
  };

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
            <Phone className="w-4 h-4 text-primary" />
            <span>সরাসরি যোগাযোগ ও পরামর্শ</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-3 sm:mb-4">
            আসুন কথা বলি আপনার <span className="text-gradient">পরবর্তী প্রজেক্ট</span> নিয়ে
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            যেকোনো প্রশ্ন, নতুন প্রজেক্টের পরিকল্পনা বা ফ্রি পরামর্শের জন্য সরাসরি কল, মেসেজ বা হোয়াটসঅ্যাপে যুক্ত হতে পারেন। আমরা সবসময় সহযোগিতায় প্রস্তুত।
          </p>

          {/* Quick Direct Contact Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <Button
              onClick={handleWhatsApp}
              size="lg"
              className="rounded-2xl gap-2 font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover-lift"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp এ চ্যাট করুন</span>
            </Button>
            <Button
              onClick={handleCall}
              variant="outline"
              size="lg"
              className="rounded-2xl gap-2 font-bold text-xs sm:text-sm border-primary/30 hover:bg-primary/10 shadow-xs"
            >
              <PhoneCall className="w-4 h-4 text-primary" />
              <span>সরাসরি কল দিন</span>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="rounded-2xl gap-2 font-bold text-xs sm:text-sm shadow-xs"
            >
              <Link to="/pricelist">
                <Calculator className="w-4 h-4 text-primary" />
                <span>কাজের প্রাইস লিস্ট দেখুন</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Full Contact Form and Details Section */}
      <Contact />

      <Footer />
      <MobileFloatingBar />
      <ScrollToTop />
    </div>
  );
};

export default ContactPage;
