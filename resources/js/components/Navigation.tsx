import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  Menu, 
  X, 
  Code, 
  LogIn, 
  Sparkles, 
  MessageCircle, 
  PhoneCall, 
  ShoppingBag, 
  Shield, 
  Calculator,
  Home,
  User,
  Layers,
  FolderKanban,
  Phone
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Link, useLocation } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";
import ThemeToggle from "./ThemeToggle";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const Navigation = () => {
  const { user, isAdmin } = useAuth();
  const { settings } = useSiteSettings();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "হোম", path: "/", icon: Home },
    { label: "পরিচিতি", path: "/about", icon: User },
    { label: "সেবাসমূহ", path: "/services", icon: Layers },
    { label: "প্রজেক্ট", path: "/projects", icon: FolderKanban },
    { label: "প্রাইস লিস্ট", path: "/pricelist", icon: Calculator },
    { label: "যোগাযোগ", path: "/contact", icon: Phone }
  ];

  const isPathActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleWhatsApp = () => {
    const contact = settings.contact;
    const rawPhone = contact.whatsapp || contact.phone || "8801777028791";
    const cleanPhone = rawPhone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanPhone}`, '_blank');
    setIsOpen(false);
  };

  const handleCall = () => {
    const phone = settings.contact?.phone || "01777028791";
    window.open(`tel:${phone}`, '_self');
    setIsOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-background/95 backdrop-blur-md border-b border-border/80 shadow-xs py-2" 
          : "bg-background/70 backdrop-blur-xs py-3 sm:py-4"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="flex items-center justify-between h-12 sm:h-14">
          {/* Brand Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            {settings.general?.logo_url ? (
              <img 
                src={settings.general.logo_url} 
                alt={settings.general?.logo_text || "Website Logo"} 
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-xl shadow-xs group-hover:scale-105 transition-transform" 
              />
            ) : (
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-sm group-hover:scale-105 transition-transform">
                <Code className="w-5 h-5" />
              </div>
            )}
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors leading-tight">
                {settings.general?.logo_text || settings.hero?.name || "মো: আনোয়ার হোসাইন"}
              </span>
              <span className="text-[10px] text-muted-foreground font-medium hidden sm:block">
                {settings.general?.tagline || "পোর্টফোলিও"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const active = isPathActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                    active 
                      ? "text-primary bg-primary/10 shadow-xs" 
                      : "text-foreground/80 hover:text-primary hover:bg-muted/60"
                  }`}
                >
                  <item.icon className={`w-3.5 h-3.5 ${active ? "text-primary" : "text-muted-foreground"}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Desktop Actions & Auth */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />

            {user ? (
              <div className="flex items-center gap-2">
                <Button asChild variant="outline" size="sm" className="rounded-xl border-border/80 hover:bg-primary/10 hover:text-primary gap-1.5 text-xs font-semibold">
                  {isAdmin ? (
                    <Link to="/admin/dashboard">
                      <Shield className="w-3.5 h-3.5 text-primary" />
                      অ্যাডমিন প্যানেল
                    </Link>
                  ) : (
                    <Link to="/client/dashboard">
                      <ShoppingBag className="w-3.5 h-3.5 text-emerald-500" />
                      আমার প্রজেক্ট
                    </Link>
                  )}
                </Button>
                <ProfileMenu />
              </div>
            ) : (
              <Button asChild variant="hero" size="sm" className="rounded-xl shadow-xs px-3.5 text-xs font-bold">
                <Link to="/auth">
                  <LogIn className="w-3.5 h-3.5 mr-1.5" />
                  ক্লায়েন্ট লগইন
                </Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button & Theme Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl bg-card border border-border text-foreground hover:bg-muted transition-colors shadow-xs"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-5 h-5 text-primary" />
              ) : (
                <Menu className="w-5 h-5 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Drawer */}
        {isOpen && (
          <div className="md:hidden mt-3 p-4 bg-card/95 backdrop-blur-xl border border-border/80 rounded-2xl shadow-2xl animate-fade-in space-y-3">
            {/* Quick WhatsApp & Call Bar */}
            <div className="grid grid-cols-2 gap-2 pb-2 border-b border-border/80">
              <Button 
                onClick={handleWhatsApp} 
                size="sm" 
                variant="outline"
                className="w-full text-xs font-semibold rounded-xl border-emerald-500/30 text-emerald-600 dark:text-emerald-400 gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-500" /> WhatsApp
              </Button>
              <Button 
                onClick={handleCall} 
                size="sm" 
                variant="outline"
                className="w-full text-xs font-semibold rounded-xl border-primary/30 text-primary gap-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5 text-primary" /> কল করুন
              </Button>
            </div>

            {/* Nav Links */}
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => {
                const active = isPathActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`w-full py-2.5 px-3 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center justify-between ${
                      active 
                        ? "bg-primary text-primary-foreground shadow-xs" 
                        : "text-foreground hover:bg-primary/10 hover:text-primary"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </span>
                    <span className="text-xs opacity-70">→</span>
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-border/80 flex flex-col space-y-2">
                {user ? (
                  <>
                    <Button asChild variant="outline" className="w-full justify-start rounded-xl font-medium text-xs">
                      {isAdmin ? (
                        <Link to="/admin/dashboard" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-primary font-bold">
                          <Shield className="w-4 h-4" />
                          অ্যাডমিন ড্যাশবোর্ড
                        </Link>
                      ) : (
                        <Link to="/client/dashboard" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-emerald-600 font-bold">
                          <ShoppingBag className="w-4 h-4" />
                          আমার প্রজেক্ট ড্যাশবোর্ড
                        </Link>
                      )}
                    </Button>
                    <div className="w-full flex items-center justify-between py-1 px-1">
                      <span className="text-xs text-muted-foreground">ইউজার প্রোফাইল:</span>
                      <ProfileMenu />
                    </div>
                  </>
                ) : (
                  <Button asChild variant="hero" className="w-full py-3 rounded-xl font-bold shadow-xs text-xs">
                    <Link to="/auth" onClick={() => setIsOpen(false)}>
                      <LogIn className="w-4 h-4 mr-2" />
                      ক্লায়েন্ট পোর্টাল / লগইন
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
