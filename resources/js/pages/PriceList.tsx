import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileFloatingBar from "@/components/MobileFloatingBar";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calculator, 
  Sparkles, 
  Code2, 
  Palette, 
  Video, 
  CheckCircle2, 
  Share2, 
  Copy, 
  MessageCircle, 
  Send, 
  PhoneCall, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Layers, 
  Check, 
  HelpCircle,
  ExternalLink,
  ChevronRight,
  ArrowLeft
} from "lucide-react";
import api from "@/lib/api";
import { toast } from "sonner";

interface PackageItem {
  id: string;
  name: string;
  badge?: string;
  price: string;
  duration: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

const webPackages: PackageItem[] = [
  {
    id: "web-starter",
    name: "স্টার্টার ল্যান্ডিং পেজ",
    badge: "বাজেট ফ্রেন্ডলি",
    price: "৳৪,৯৯৯ - ৳৭,৯৯৯",
    duration: "৩-৫ কার্যদিবস",
    description: "এক পেজের আকর্ষণীয় ল্যান্ডিং পেজ যা আপনার পণ্য বা ব্যক্তিগত পোর্টফোলিও উপস্থাপনে সেরা।",
    features: [
      "১-৩ সেকশন রেসপন্সিভ লেআউট",
      "মোবাইল, ট্যাবলেট ও ডেস্কটপ অপ্টিমাইজড",
      "সরাসরি WhatsApp ও কল বাটন",
      "ফাস্ট লোডিং ও বেসিক এসইও (SEO)",
      "কন্টাক্ট মেসেজ ফর্ম"
    ]
  },
  {
    id: "web-business",
    name: "স্ট্যান্ডার্ড বিজনেস সাইট",
    badge: "সবচেয়ে জনপ্রিয় ⭐",
    price: "৳১১,৯৯৯ - ৳১৭,৯৯৯",
    duration: "৭-১০ কার্যদিবস",
    recommended: true,
    description: "যেকোনো প্রতিষ্ঠান, এজেন্সি বা ব্র্যান্ডের জন্য পূর্ণাঙ্গ ডায়নামিক ওয়েবসাইট।",
    features: [
      "৫-৮ পেজ কমপ্লিট বিজনেস ওয়েবসাইট",
      "কাস্টম আধুনিক UI/UX ইন্টারফেস",
      "সার্ভিস, পোর্টফোলিও ও রিভিউ সেকশন",
      "অ্যাডমিন প্যানেল দিয়ে কন্টেন্ট পরিবর্তন",
      "অনলাইন কোটেশন ও মেসেজ সিস্টেম",
      "ফ্রি ১ মাসের টেকনিক্যাল সাপোর্ট"
    ]
  },
  {
    id: "web-ecommerce",
    name: "ই-কমার্স ও কাস্টম ওয়েব অ্যাপ",
    badge: "ফুল প্রফেশনাল",
    price: "৳২৪,৯৯৯+",
    duration: "১৫-২৫ কার্যদিবস",
    description: "অনলাইন স্টোর, ডিজিটাল মার্কেটপ্লেস বা পেমেন্ট সিস্টেমযুক্ত কাস্টম ওয়েব প্ল্যাটফর্ম।",
    features: [
      "আনলিমিটেড প্রোডাক্ট ও ক্যাটাগরি ম্যানেজমেন্ট",
      "বিকাশ, নগদ ও কার্ড পেমেন্ট গেটওয়ে",
      "কাস্টমার অর্ডার ও ইনভয়েস ট্র্যাকিং",
      "অ্যাডমিন কন্ট্রোল হাব ও ক্লায়েন্ট ড্যাশবোর্ড",
      "স্পিড ও ডেটাবেজ হাই-পারফরম্যান্স অপ্টিমাইজেশন",
      "ফ্রি ৩ মাসের টেকনিক্যাল মেইনটেন্যান্স"
    ]
  }
];

const designPackages: PackageItem[] = [
  {
    id: "design-logo",
    name: "লোগো ও ব্র্যান্ড আইডেন্টিটি",
    badge: "ব্র্যান্ড স্টার্টআপ",
    price: "৳২,৪৯৯ - ৳৪,৯৯৯",
    duration: "২-৩ দিন",
    description: "আপনার ব্যবসার জন্য অর্থবহ, আধুনিক ও স্মরণীয় ইউনিক লোগো ডিজাইন।",
    features: [
      "৩টি ভিন্ন ভিন্ন ইউনিক কনসেপ্ট",
      "আনলিমিটেড রিভিশন সুবিধা",
      "হাই-রেজুলেশন ভেক্টর ফাইল (AI, EPS, SVG)",
      "স্বচ্ছ ব্যাকগ্রাউন্ড PNG ও প্রিন্ট-রেডি PDF",
      "সোশ্যাল মিডিয়া প্রোফাইল সাইজ কিট"
    ]
  },
  {
    id: "design-social",
    name: "সোশ্যাল মিডিয়া ব্র্যান্ডিং কিট",
    badge: "বেস্ট সেলার 🔥",
    price: "৳৩,৯৯৯ - ৳৬,৯৯৯",
    duration: "৩-৫ দিন",
    recommended: true,
    description: "ফেসবুক, ইনস্টাগ্রাম ও লিঙ্কডইনের জন্য আকর্ষণীয় পোস্ট ও ব্যানার ডিজাইন প্যাকেজ।",
    features: [
      "১০-১৫টি প্রিমিয়াম সোশ্যাল পোস্ট/অ্যাড ব্যানার",
      "ফেসবুক ও ইউটিউব কভার আর্ট",
      "ব্র্যান্ড কালার গাইড ও ফন্ট কনসিস্টেন্সি",
      "বিজ্ঞাপন (Facebook Ads) উপযোগী ফরম্যাট",
      "সোর্স ফাইল ও দ্রুত ডেলিভারি"
    ]
  },
  {
    id: "design-uiux",
    name: "ওয়েবসাইট ও অ্যাপ UI/UX",
    badge: "প্রো লেভেল",
    price: "৳৭,৯৯৯ - ৳১৪,৯৯৯",
    duration: "৫-৮ দিন",
    description: "ফিগমা (Figma)-তে তৈরি ইন্টারেক্টিভ ও নিখুঁত ইউজার এক্সপেরিয়েন্স ডিজাইন।",
    features: [
      "পূর্ণাঙ্গ আধুনিক ফিগমা (Figma) প্রোটোটাইপ",
      "পিক্সেল-পারফেক্ট মোবাইল ও ডেস্কটপ ভিউ",
      "ডিজাইন সিস্টেম, কম্পোনেন্ট ও আইকন বান্ডেল",
      "ডেভেলপারদের জন্য প্রস্তুত হ্যান্ডঅফ গাইড",
      "ইউজার-ফ্রেন্ডলি নেভিগেশন ও অ্যানিমেশন ফ্লো"
    ]
  }
];

const videoPackages: PackageItem[] = [
  {
    id: "video-shorts",
    name: "রিলস ও শর্টস প্যাকেজ",
    badge: "ভাইরাল গ্রোথ",
    price: "৳৯৯৯ - ৳১,৭৯৯ / ভিডিও",
    duration: "২৪-৪৮ ঘণ্টা",
    description: "ইনস্টাগ্রাম রিলস, ফেসবুক ও টিকটকের জন্য আকর্ষণীয় ও এনগেজিং ভার্টিক্যাল ভিডিও।",
    features: [
      "সিনেমাটিক হুক্স ও দ্রুত কাট এডিটিং",
      "বাংলা ও ইংরেজি ট্রেন্ডি অটো-ক্যাপশন",
      "সাউন্ড এফেক্টস ও ব্যাকগ্রাউন্ড অডিও",
      "কালার এনহ্যান্সমেন্ট ও হাই-কোয়ালিটি এক্সপোর্ট",
      "বাল্ক (৫+ ভিডিও) অর্ডারে বিশেষ ছাড়"
    ]
  },
  {
    id: "video-youtube",
    name: "ইউটিউব ও ব্লগ ভিডিও এডিটিং",
    badge: "কনটেন্ট ক্রিয়েটর 🎥",
    price: "৳২,৯৯৯ - ৳৪,৯৯৯ / ভিডিও",
    duration: "২-৩ দিন",
    recommended: true,
    description: "ইউটিউব টিউটোরিয়াল, ভ্লগ, পডকাস্ট বা রিভিউ ভিডিওর নিখুঁত ও প্রোফেশনাল এডিটিং।",
    features: [
      "মাল্টি-ক্যামেরা সিনক্রোনাইজেশন ও নয়েজ রিমুভাল",
      "কালার গ্রেডিং ও লাইটিং কারেকশন",
      "B-Roll, লোয়ার-থার্ড ও প্রাসঙ্গিক গ্রাফিক্স",
      "এঙ্গেজিং ট্রানজিশন ও সাউন্ড ডিজাইন",
      "4K বা 1080p ফুল HD মাস্টার ফাইল"
    ]
  },
  {
    id: "video-commercial",
    name: "কমার্শিয়াল ও মোশন প্রোমো",
    badge: "বিজ্ঞাপন স্পেশাল",
    price: "৳৫,৯৯৯ - ৳১১,৯৯৯",
    duration: "৩-৫ দিন",
    description: "পণ্য বা সেবার বিজ্ঞাপনের জন্য মোশন গ্রাফিক্স ও আকর্ষণীয় সিনেমাটিক ভিডিও।",
    features: [
      "মোশন গ্রাফিক্স ও লোগো অ্যানিমেশন",
      "ভয়েসওভার সিনক্রোনাইজেশন ও স্টোরিটেলিং",
      "সোশ্যাল মিডিয়া স্পনসরড বিজ্ঞাপনের জন্য অপ্টিমাইজড",
      "হাই-ইমপ্যাক্ট ভিজ্যুয়াল এফেক্টস",
      "আনলিমিটেড রিভিশন"
    ]
  }
];

const PriceList = () => {
  const { settings } = useSiteSettings();
  const contact = settings.contact;

  const rawPhone = contact?.whatsapp || contact?.phone || "8801777028791";
  const cleanPhone = rawPhone.replace(/[^0-9]/g, '');

  // Form State
  const [selectedService, setSelectedService] = useState("ওয়েব ডেভেলপমেন্ট");
  const [selectedPackage, setSelectedPackage] = useState("স্ট্যান্ডার্ড বিজনেস সাইট");
  const [budgetRange, setBudgetRange] = useState("৳১০,০০০ - ৳২০,০০০");
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Copy link handler
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/pricelist`;
    }
    return "https://anowerit.com/pricelist";
  };

  const handleCopyLink = () => {
    const url = getShareUrl();
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      toast.success("প্রাইস লিস্ট ও রিকোয়েস্ট ফর্মের লিঙ্ক কপি হয়েছে!", {
        description: "এখন যে কাউকে সরাসরি এই লিঙ্কটি পাঠাতে পারবেন।"
      });
      setTimeout(() => setCopied(false), 2500);
    }).catch(() => {
      toast.error("লিংক কপি করতে ব্যর্থ হয়েছে।");
    });
  };

  const handleShareWhatsApp = () => {
    const url = getShareUrl();
    const text = `আসসালামু আলাইকুম! মোঃ আনোয়ার হোসাইনের কাজের অফিসিয়াল প্রাইস লিস্ট ও প্রজেক্ট রিকোয়েস্ট ফর্ম এখানে দেখুন:\n${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleDirectWhatsAppOrder = () => {
    if (!clientName.trim() || !clientPhone.trim()) {
      toast.error("অনুগ্রহ করে আপনার নাম এবং মোবাইল নম্বরটি লিখুন");
      return;
    }

    const message = `আসসালামু আলাইকুম আনোয়ার ভাই!\nআমি আপনার ওয়েবসাইট থেকে কাজের রিকোয়েস্ট পাঠাচ্ছি:\n\n` +
      `📌 সেবার ধরন: ${selectedService}\n` +
      `📦 প্যাকেজ: ${selectedPackage}\n` +
      `💰 বাজেট রেঞ্জ: ${budgetRange}\n` +
      `📝 প্রজেক্টের নাম: ${projectName || 'নির্দিষ্ট নেই'}\n` +
      `📋 বিস্তারিত চাহিদা: ${description || 'আলোচনা সাপেক্ষে'}\n\n` +
      `👤 ক্লায়েন্টের নাম: ${clientName}\n` +
      `📞 যোগাযোগ নম্বর: ${clientPhone}\n` +
      `📧 ইমেইল: ${clientEmail || 'দেওয়া হয়নি'}\n\n` +
      `অনুগ্রহ করে কোটেশন ও পরবর্তী ধাপ জানাবেন।`;

    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!clientName.trim()) {
      toast.error("আপনার নাম আবশ্যক");
      return;
    }
    if (!clientPhone.trim()) {
      toast.error("আপনার WhatsApp বা মোবাইল নম্বর দিন");
      return;
    }

    setSubmitting(true);

    const subject = `[প্রাইস রিকোয়েস্ট ফর্ম] ${selectedService} - ${selectedPackage}`;
    const detailedMessage = `নতুন প্রজেক্ট রিকোয়েস্ট জমা পড়েছে:\n` +
      `- সেবার ধরন: ${selectedService}\n` +
      `- প্যাকেজ: ${selectedPackage}\n` +
      `- বাজেট রেঞ্জ: ${budgetRange}\n` +
      `- প্রজেক্টের শিরোনাম: ${projectName || 'নির্দিষ্ট নেই'}\n` +
      `- বিস্তারিত বিবরণ:\n${description || 'কোনো বিবরণ দেওয়া হয়নি'}\n\n` +
      `ক্লায়েন্টের যোগাযোগ:\n` +
      `- নাম: ${clientName}\n` +
      `- মোবাইল/WhatsApp: ${clientPhone}\n` +
      `- ইমেইল: ${clientEmail || 'দেওয়া হয়নি'}\n` +
      `- তারিখ: ${new Date().toLocaleString('bn-BD')}`;

    try {
      await api.post('/contact', {
        name: clientName,
        email: clientEmail.trim() || `client_${Date.now()}@quote.local`,
        phone: clientPhone,
        subject,
        message: detailedMessage
      });

      setSubmitted(true);
      toast.success("আপনার প্রজেক্ট রিকোয়েস্ট সফলভাবে গৃহীত হয়েছে!", {
        description: "খুব শীঘ্রই আপনার নম্বরে বিস্তারিত কোটেশন পাঠানো হবে।"
      });
    } catch (err: any) {
      console.error(err);
      toast.error("রিকোয়েস্ট পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন বা সরাসরি WhatsApp এ জানান।");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSelectPackageToForm = (serviceTitle: string, packageName: string, priceStr: string) => {
    setSelectedService(serviceTitle);
    setSelectedPackage(packageName);
    setBudgetRange(priceStr);

    const formEl = document.getElementById('request-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
    toast.info(`"${packageName}" নির্বাচিত হয়েছে`, {
      description: "নিচের ফর্মে আপনার তথ্য দিয়ে সরাসরি সাবমিট করুন।"
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pb-24 md:pb-0">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-8 sm:pt-32 sm:pb-12 gradient-hero relative overflow-hidden border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-4xl">
          {/* Back to Home Button */}
          <div className="mb-4 flex items-center justify-center">
            <Link 
              to="/" 
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors py-1 px-3 rounded-full bg-card/60 border border-border"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>মূল পোর্টফোলিওতে ফিরে যান</span>
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-semibold mb-3">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>অফিসিয়াল মূল্য তালিকা ও প্রজেক্ট রিকোয়েস্ট হাব</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-3 sm:mb-4">
            কাজের <span className="text-gradient">প্রাইস লিস্ট</span> ও ডিজাইন রিকোয়েস্ট
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
            স্বচ্ছ মূল্য তালিকা ও আপনার বাজেটের মধ্যে সেরা কোয়ালিটির নিশ্চয়তা। যেকোনো প্যাকেজ নির্বাচন করুন অথবা সরাসরি কাস্টম রিকোয়েস্ট ফর্ম পূরণ করুন।
          </p>

          {/* Shareable Link Bar (The core requirement for client sharing) */}
          <div className="p-3 sm:p-4 rounded-2xl bg-card/90 backdrop-blur-md border border-primary/30 shadow-md max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-left w-full sm:w-auto">
              <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Share2 className="w-4 h-4" />
              </div>
              <div className="truncate">
                <p className="text-[11px] font-semibold text-muted-foreground">শেয়ারযোগ্য সরাসরি লিঙ্ক:</p>
                <p className="text-xs sm:text-sm font-bold text-foreground font-mono truncate">
                  {getShareUrl()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <Button
                onClick={handleCopyLink}
                variant="hero"
                size="sm"
                className="flex-1 sm:flex-initial rounded-xl gap-1.5 text-xs font-bold py-2.5 px-4 shadow-sm"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "কপি হয়েছে!" : "লিঙ্ক কপি করুন"}</span>
              </Button>

              <Button
                onClick={handleShareWhatsApp}
                variant="outline"
                size="sm"
                className="rounded-xl gap-1.5 text-xs font-semibold py-2.5 px-3 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10"
              >
                <MessageCircle className="w-4 h-4 text-emerald-500" />
                <span className="hidden sm:inline">WhatsApp</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area: Packages & Pricing */}
      <section className="py-8 sm:py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="text-center mb-6 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-1.5">
              সেবা ভিত্তিক প্রাইস প্যাকেজসমূহ
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              আপনার প্রয়োজনীয় সেবা বেছে নিন এবং ১-ক্লিকে রিকোয়েস্ট তৈরি করুন
            </p>
          </div>

          <Tabs defaultValue="web" className="space-y-6 sm:space-y-8">
            <div className="flex justify-center">
              <TabsList className="grid grid-cols-3 max-w-md w-full h-12 p-1 rounded-2xl bg-muted/60 border border-border">
                <TabsTrigger value="web" className="rounded-xl gap-1.5 text-xs sm:text-sm font-semibold">
                  <Code2 className="w-4 h-4" />
                  <span>ওয়েব সাইট</span>
                </TabsTrigger>
                <TabsTrigger value="design" className="rounded-xl gap-1.5 text-xs sm:text-sm font-semibold">
                  <Palette className="w-4 h-4" />
                  <span>ডিজাইন</span>
                </TabsTrigger>
                <TabsTrigger value="video" className="rounded-xl gap-1.5 text-xs sm:text-sm font-semibold">
                  <Video className="w-4 h-4" />
                  <span>ভিডিও</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* TAB 1: WEB DEVELOPMENT */}
            <TabsContent value="web" className="animate-fade-in space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {webPackages.map((pkg) => (
                  <Card 
                    key={pkg.id} 
                    className={`gradient-card border transition-all duration-300 rounded-2xl flex flex-col justify-between overflow-hidden relative shadow-sm hover:shadow-md ${
                      pkg.recommended ? "border-primary shadow-primary/10 ring-1 ring-primary/40" : "border-border/80"
                    }`}
                  >
                    {pkg.badge && (
                      <div className="absolute top-3 right-3">
                        <Badge 
                          variant={pkg.recommended ? "default" : "secondary"} 
                          className="text-[10px] sm:text-xs font-semibold px-2 py-0.5"
                        >
                          {pkg.badge}
                        </Badge>
                      </div>
                    )}

                    <CardHeader className="pb-3 sm:pb-4">
                      <CardTitle className="text-lg sm:text-xl font-bold text-foreground">
                        {pkg.name}
                      </CardTitle>
                      <div className="pt-2">
                        <span className="text-xl sm:text-2xl font-black text-primary font-mono">
                          {pkg.price}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                          <Clock className="w-3.5 h-3.5 text-emerald-500" />
                          <span>ডেলিভারি: {pkg.duration}</span>
                        </div>
                      </div>
                      <CardDescription className="text-xs text-muted-foreground mt-2 leading-relaxed">
                        {pkg.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4 pt-0">
                      <div className="space-y-2 border-t border-border/60 pt-3">
                        <p className="text-[11px] font-bold text-foreground uppercase tracking-wider">প্যাকেজে অন্তর্ভুক্ত:</p>
                        {pkg.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-foreground/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <Button
                        onClick={() => handleSelectPackageToForm("ওয়েব ডেভেলপমেন্ট", pkg.name, pkg.price)}
                        variant={pkg.recommended ? "hero" : "outline"}
                        className="w-full rounded-xl gap-2 font-bold text-xs py-2.5 mt-2"
                      >
                        <span>এই প্যাকেজটি বেছে নিন</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* TAB 2: GRAPHICS & UI/UX */}
            <TabsContent value="design" className="animate-fade-in space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {designPackages.map((pkg) => (
                  <Card 
                    key={pkg.id} 
                    className={`gradient-card border transition-all duration-300 rounded-2xl flex flex-col justify-between overflow-hidden relative shadow-sm hover:shadow-md ${
                      pkg.recommended ? "border-purple-500 shadow-purple-500/10 ring-1 ring-purple-500/40" : "border-border/80"
                    }`}
                  >
                    {pkg.badge && (
                      <div className="absolute top-3 right-3">
                        <Badge 
                          variant={pkg.recommended ? "default" : "secondary"} 
                          className={`text-[10px] sm:text-xs font-semibold px-2 py-0.5 ${pkg.recommended ? "bg-purple-600" : ""}`}
                        >
                          {pkg.badge}
                        </Badge>
                      </div>
                    )}

                    <CardHeader className="pb-3 sm:pb-4">
                      <CardTitle className="text-lg sm:text-xl font-bold text-foreground">
                        {pkg.name}
                      </CardTitle>
                      <div className="pt-2">
                        <span className="text-xl sm:text-2xl font-black text-purple-600 dark:text-purple-400 font-mono">
                          {pkg.price}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                          <Clock className="w-3.5 h-3.5 text-emerald-500" />
                          <span>ডেলিভারি: {pkg.duration}</span>
                        </div>
                      </div>
                      <CardDescription className="text-xs text-muted-foreground mt-2 leading-relaxed">
                        {pkg.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4 pt-0">
                      <div className="space-y-2 border-t border-border/60 pt-3">
                        <p className="text-[11px] font-bold text-foreground uppercase tracking-wider">প্যাকেজে অন্তর্ভুক্ত:</p>
                        {pkg.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-foreground/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-purple-500 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <Button
                        onClick={() => handleSelectPackageToForm("গ্রাফিক্স ও UI/UX ডিজাইন", pkg.name, pkg.price)}
                        variant={pkg.recommended ? "default" : "outline"}
                        className={`w-full rounded-xl gap-2 font-bold text-xs py-2.5 mt-2 ${pkg.recommended ? "bg-purple-600 hover:bg-purple-700 text-white" : ""}`}
                      >
                        <span>এই প্যাকেজটি বেছে নিন</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* TAB 3: VIDEO EDITING */}
            <TabsContent value="video" className="animate-fade-in space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {videoPackages.map((pkg) => (
                  <Card 
                    key={pkg.id} 
                    className={`gradient-card border transition-all duration-300 rounded-2xl flex flex-col justify-between overflow-hidden relative shadow-sm hover:shadow-md ${
                      pkg.recommended ? "border-pink-500 shadow-pink-500/10 ring-1 ring-pink-500/40" : "border-border/80"
                    }`}
                  >
                    {pkg.badge && (
                      <div className="absolute top-3 right-3">
                        <Badge 
                          variant={pkg.recommended ? "default" : "secondary"} 
                          className={`text-[10px] sm:text-xs font-semibold px-2 py-0.5 ${pkg.recommended ? "bg-pink-600" : ""}`}
                        >
                          {pkg.badge}
                        </Badge>
                      </div>
                    )}

                    <CardHeader className="pb-3 sm:pb-4">
                      <CardTitle className="text-lg sm:text-xl font-bold text-foreground">
                        {pkg.name}
                      </CardTitle>
                      <div className="pt-2">
                        <span className="text-xl sm:text-2xl font-black text-pink-600 dark:text-pink-400 font-mono">
                          {pkg.price}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                          <Clock className="w-3.5 h-3.5 text-emerald-500" />
                          <span>ডেলিভারি: {pkg.duration}</span>
                        </div>
                      </div>
                      <CardDescription className="text-xs text-muted-foreground mt-2 leading-relaxed">
                        {pkg.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4 pt-0">
                      <div className="space-y-2 border-t border-border/60 pt-3">
                        <p className="text-[11px] font-bold text-foreground uppercase tracking-wider">প্যাকেজে অন্তর্ভুক্ত:</p>
                        {pkg.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-foreground/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-pink-500 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <Button
                        onClick={() => handleSelectPackageToForm("ভিডিও এডিটিং", pkg.name, pkg.price)}
                        variant={pkg.recommended ? "default" : "outline"}
                        className={`w-full rounded-xl gap-2 font-bold text-xs py-2.5 mt-2 ${pkg.recommended ? "bg-pink-600 hover:bg-pink-700 text-white" : ""}`}
                      >
                        <span>এই প্যাকেজটি বেছে নিন</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Standalone Project & Design Request Form */}
      <section id="request-form" className="py-8 sm:py-16 bg-muted/20 border-t border-border/60">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <Card className="border border-border/80 shadow-lg rounded-2xl sm:rounded-3xl overflow-hidden bg-card">
            <CardHeader className="bg-primary/5 border-b border-border/60 p-4 sm:p-6 text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mx-auto mb-2">
                <Calculator className="w-3.5 h-3.5" />
                <span>অনলাইন ডিজাইন ও কোটেশন রিকোয়েস্ট</span>
              </div>
              <CardTitle className="text-xl sm:text-2xl font-bold text-foreground">
                কাস্টম প্রজেক্ট রিকোয়েস্ট ফর্ম
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm text-muted-foreground mt-1">
                আপনার চাহিদা অনুযায়ী ফর্মটি পূরণ করে সাবমিট করুন। আমরা দ্রুত আপনার সাথে যোগাযোগ করব।
              </CardDescription>
            </CardHeader>

            <CardContent className="p-4 sm:p-8">
              {submitted ? (
                <div className="text-center py-8 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    ধন্যবাদ! আপনার রিকোয়েস্ট জমা হয়েছে
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                    আপনার দেওয়া নম্বরে খুব শীঘ্রই বিস্তারিত কোটেশন ও ডেমো পাঠানো হবে। জরুরি আলোচনার জন্য সরাসরি হোয়াটসঅ্যাপেও কথা বলতে পারেন।
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
                    <Button 
                      onClick={() => setSubmitted(false)}
                      variant="outline"
                      className="rounded-xl text-xs"
                    >
                      নতুন আরেকটি রিকোয়েস্ট পাঠান
                    </Button>
                    <Button
                      onClick={handleDirectWhatsAppOrder}
                      variant="hero"
                      className="rounded-xl text-xs bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp এ সাথে সাথে কথা বলুন</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitForm} className="space-y-4 sm:space-y-5">
                  {/* Service & Package Selection */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">সেবার ধরন</Label>
                      <select 
                        value={selectedService}
                        onChange={e => setSelectedService(e.target.value)}
                        className="w-full h-10 px-3 rounded-xl border border-border bg-background text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                      >
                        <option value="ওয়েব ডেভেলপমেন্ট">ওয়েব ডেভেলপমেন্ট</option>
                        <option value="গ্রাফিক্স ও UI/UX ডিজাইন">গ্রাফিক্স ও UI/UX ডিজাইন</option>
                        <option value="ভিডিও এডিটিং">ভিডিও এডিটিং</option>
                        <option value="অল-ইন-ওয়ান কম্বো প্যাকেজ">অল-ইন-ওয়ান কম্বো প্যাকেজ</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">পছন্দের প্যাকেজ / স্কেল</Label>
                      <Input 
                        value={selectedPackage}
                        onChange={e => setSelectedPackage(e.target.value)}
                        placeholder="যেমন: বিজনেস ওয়েবসাইট / লোগো ডিজাইন"
                        className="rounded-xl h-10 text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* Budget & Project Title */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">আনুমানিক বাজেট রেঞ্জ</Label>
                      <Input 
                        value={budgetRange}
                        onChange={e => setBudgetRange(e.target.value)}
                        placeholder="যেমন: ৳১০,০০০ - ৳১৫,০০০ বা আলোচনা সাপেক্ষে"
                        className="rounded-xl h-10 text-xs sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">প্রজেক্ট / প্রতিষ্ঠানের নাম</Label>
                      <Input 
                        value={projectName}
                        onChange={e => setProjectName(e.target.value)}
                        placeholder="যেমন: আমার অনলাইন শপ বা কোম্পানি"
                        className="rounded-xl h-10 text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">প্রজেক্টের বিবরণ ও আপনার চাহিদা</Label>
                    <Textarea 
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      placeholder="আপনার কাজের ধরন, কী কী ফিচার চান বা কোনো রেফারেন্স ওয়েবসাইট/ডিজাইনের লিংক থাকলে এখানে লিখুন..."
                      rows={3}
                      className="rounded-xl text-xs sm:text-sm resize-none"
                    />
                  </div>

                  {/* Client Contact Info */}
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-muted/40 border border-border space-y-3">
                    <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                      <span>আপনার যোগাযোগের তথ্য (কোটেশন পাঠানোর জন্য)</span>
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label className="text-xs font-medium">আপনার নাম *</Label>
                        <Input 
                          value={clientName}
                          onChange={e => setClientName(e.target.value)}
                          placeholder="আপনার পূর্ণ নাম"
                          required
                          className="rounded-xl h-9 text-xs"
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs font-medium text-emerald-600 dark:text-emerald-400">WhatsApp / মোবাইল নম্বর *</Label>
                        <Input 
                          type="tel"
                          value={clientPhone}
                          onChange={e => setClientPhone(e.target.value)}
                          placeholder="017XXXXXXXX"
                          required
                          className="rounded-xl h-9 text-xs border-emerald-500/40 focus:border-emerald-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs font-medium">ইমেইল এড্রেস (ঐচ্ছিক)</Label>
                      <Input 
                        type="email"
                        value={clientEmail}
                        onChange={e => setClientEmail(e.target.value)}
                        placeholder="client@gmail.com"
                        className="rounded-xl h-9 text-xs"
                      />
                    </div>
                  </div>

                  {/* Submit Actions */}
                  <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                    <Button 
                      type="submit" 
                      disabled={submitting}
                      className="flex-1 py-5 rounded-xl font-bold text-xs sm:text-sm gap-2 bg-primary text-primary-foreground shadow-md hover-lift"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? "পাঠানো হচ্ছে..." : "অনলাইনে রিকোয়েস্ট জমা দিন 🚀"}</span>
                    </Button>

                    <Button
                      type="button"
                      onClick={handleDirectWhatsAppOrder}
                      variant="outline"
                      className="py-5 rounded-xl font-bold text-xs sm:text-sm gap-2 border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-500" />
                      <span>WhatsApp-এ সরাসরি পাঠান 💬</span>
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust & Guarantee Section */}
      <section className="py-8 bg-card border-t border-border/60">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center sm:text-left">
            <div className="p-4 rounded-2xl bg-muted/30 border border-border/60 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-foreground">স্বচ্ছ মূল্য তালিকা</h4>
                <p className="text-[11px] text-muted-foreground">কোনো গোপন ফি নেই, পরিষ্কার বাজেট আলোচনা</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-muted/30 border border-border/60 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-foreground">সময়মতো ডেলিভারি</h4>
                <p className="text-[11px] text-muted-foreground">প্রতিটি প্রজেক্ট নির্ধারিত ডেডলাইনের মধ্যে সম্পন্ন</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-muted/30 border border-border/60 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-foreground">ফ্রি আফটার-সেলস সাপোর্ট</h4>
                <p className="text-[11px] text-muted-foreground">ডেলিভারির পরেও প্রয়োজনীয় কারিগরি সহায়তা</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MobileFloatingBar />
    </div>
  );
};

export default PriceList;
