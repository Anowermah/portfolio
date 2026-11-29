import { Link } from "react-router-dom";
import { 
  Heart, 
  Code, 
  Mail, 
  Phone, 
  MapPin, 
  MessageCircle, 
  Shield, 
  ShoppingBag, 
  Globe, 
  Github, 
  Linkedin, 
  Facebook, 
  Twitter, 
  Calculator, 
  ArrowRight,
  Sparkles
} from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { useAuth } from "@/hooks/useAuth";

const Footer = () => {
  const { settings } = useSiteSettings();
  const { user, isAdmin } = useAuth();
  const hero = settings.hero;
  const footer = settings.footer;
  const contact = settings.contact;

  const rawPhone = contact?.whatsapp || contact?.phone || "8801777028791";
  const cleanPhone = rawPhone.replace(/[^0-9]/g, '');

  const quickLinks = [
    { label: "হোম পেজ", path: "/" },
    { label: "আমার পরিচিতি", path: "/about" },
    { label: "সেবাসমূহ ও দক্ষতা", path: "/services" },
    { label: "প্রজেক্ট পোর্টফোলিও", path: "/projects" },
    { label: "কাজের প্রাইস লিস্ট", path: "/pricelist" },
    { label: "সরাসরি যোগাযোগ", path: "/contact" }
  ];

  const serviceLinks = [
    { label: "কাস্টম ওয়েব ডেভেলপমেন্ট", path: "/services" },
    { label: "বিজনেস ওয়েবসাইট ও ল্যান্ডিং পেজ", path: "/services" },
    { label: "ই-কমার্স সমাধান ও পেমেন্ট", path: "/services" },
    { label: "লোগো ও ব্র্যান্ড আইডেন্টিটি", path: "/services" },
    { label: "UI/UX ডিজাইন ও ফিগমা প্রোটোটাইপ", path: "/services" },
    { label: "ইউটিউব ও রিলস ভিডিও এডিটিং", path: "/services" }
  ];

  return (
    <footer className="bg-card border-t border-border/80 text-foreground pt-12 pb-8 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-10 border-b border-border/60">
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              {settings.general?.logo_url ? (
                <img 
                  src={settings.general.logo_url} 
                  alt={settings.general?.logo_text || "Logo"} 
                  className="w-9 h-9 object-contain rounded-xl shadow-xs group-hover:scale-105 transition-transform" 
                />
              ) : (
                <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-sm group-hover:scale-105 transition-transform">
                  <Code className="w-5 h-5" />
                </div>
              )}
              <div className="flex flex-col">
                <span className="font-bold text-base sm:text-lg tracking-tight group-hover:text-primary transition-colors leading-tight">
                  {settings.general?.logo_text || hero.name || "মো: আনোয়ার হোসাইন"}
                </span>
                <span className="text-[11px] text-muted-foreground font-medium">
                  {settings.general?.tagline || "Web Developer & Designer"}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {footer.bio || "প্রযুক্তিগত সকল বিষয়ে পারদর্শী একজন ক্রিয়েটিভ প্রফেশনাল। আধুনিক ও মানসম্মত ডিজিটাল সমাধান দিতে সর্বদা প্রস্তুত।"}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>ফ্রিল্যান্স ও রিমোট কাজের জন্য প্রস্তুত</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-1">
              {contact.github && (
                <a 
                  href={contact.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {contact.linkedin && (
                <a 
                  href={contact.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              {contact.facebook && (
                <a 
                  href={contact.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-blue-600 hover:bg-blue-600/10 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {contact.twitter && (
                <a 
                  href={contact.twitter} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-sky-500 hover:bg-sky-500/10 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
              ওয়েবসাইট পেজসমূহ
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link 
                    to={item.path} 
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 py-0.5 group"
                  >
                    <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">›</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
              ডিজিটাল সেবাসমূহ
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {serviceLinks.map((item, idx) => (
                <li key={idx}>
                  <Link 
                    to={item.path} 
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 py-0.5 group"
                  >
                    <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">›</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
              যোগাযোগ ও সহায়তা
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-muted-foreground">
              <a 
                href={`tel:${contact.phone || "01777028791"}`} 
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>{contact.phone || "01777028791"}</span>
              </a>

              <a 
                href={`https://wa.me/${cleanPhone}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-emerald-500 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>WhatsApp এ সরাসরি মেসেজ</span>
              </a>

              <a 
                href={`mailto:${contact.email || "anower9135@gmail.com"}`} 
                className="flex items-center gap-2 hover:text-primary transition-colors truncate"
              >
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span className="truncate">{contact.email || "anower9135@gmail.com"}</span>
              </a>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>{contact.address || "ঢাকা, বাংলাদেশ"}</span>
              </div>
            </div>

            {/* Quick Price List Button */}
            <div className="pt-2">
              <Link 
                to="/pricelist"
                className="inline-flex items-center gap-1.5 py-2 px-3.5 rounded-xl bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 text-xs font-bold transition-all shadow-xs"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>কাজের মূল্য তালিকা দেখুন</span>
                <ArrowRight className="w-3 h-3 ml-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground text-center sm:text-left">
          <p>
            {footer.copyright || `© ২০২৬ ${hero.name || "মো: আনোয়ার হোসাইন"}। সর্বস্বত্ব সংরক্ষিত।`}
          </p>

          <div className="flex items-center justify-center gap-1.5">
            <span>কাজের প্রতি নিষ্ঠার সাথে তৈরি</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse" />
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              isAdmin ? (
                <Link to="/admin/dashboard" className="hover:text-primary transition-colors flex items-center gap-1 font-semibold text-primary">
                  <Shield className="w-3.5 h-3.5" /> অ্যাডমিন প্যানেল
                </Link>
              ) : (
                <Link to="/client/dashboard" className="hover:text-emerald-500 transition-colors flex items-center gap-1 font-semibold text-emerald-600">
                  <ShoppingBag className="w-3.5 h-3.5" /> ক্লায়েন্ট পোর্টাল
                </Link>
              )
            ) : (
              <Link to="/admin/login" className="hover:text-primary transition-colors flex items-center gap-1 font-medium">
                <Shield className="w-3.5 h-3.5" /> অ্যাডমিন লগইন
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
