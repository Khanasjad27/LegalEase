import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Search,
  Sparkles,
  ChevronRight,
  MessageCircle,
  ShieldAlert,
  FileText,
  Cpu,
  Lock,
  Globe2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Layout } from "@/components/layout/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [quickQuery, setQuickQuery] = useState("");

  const popularSearches = [
    t("index.hero.sample1"),
    t("index.hero.sample2"),
    t("index.hero.sample3"),
    t("index.hero.sample4"),
  ];

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickQuery.trim()) {
      navigate(`/get-help?q=${encodeURIComponent(quickQuery.trim())}`);
    } else {
      navigate("/get-help");
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-dark via-primary to-navy py-20 md:py-32 border-b border-border/20 text-primary-foreground">
      {/* Background Ambience & Grid */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent rounded-full blur-[128px]" />
        <div className="absolute top-1/2 -right-20 w-96 h-96 bg-teal-light rounded-full blur-[128px]" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-teal-light text-xs md:text-sm font-medium mb-6 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>{t("index.hero.badge")}</span>
          </motion.div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.15]">
            {t("index.hero.title")}{" "}
            <span className="bg-gradient-to-r from-teal-light via-teal to-accent bg-clip-text text-transparent">
              {t("index.hero.titleAccent")}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            {t("index.hero.description")}
          </p>

          {/* Live Quick-Triage Search Box */}
          <motion.form
            onSubmit={handleQuickSubmit}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto mb-6"
          >
            <div className="relative flex items-center bg-card/95 text-foreground rounded-2xl shadow-elevated border border-border/60 p-1.5 focus-within:ring-2 focus-within:ring-accent transition-all">
              <Search className="w-5 h-5 text-muted-foreground ml-3 shrink-0" />
              <Input
                type="text"
                placeholder={t("index.hero.searchPlaceholder")}
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                className="border-0 shadow-none focus-visible:ring-0 text-foreground text-sm md:text-base placeholder:text-muted-foreground/70 bg-transparent"
              />
              <Button type="submit" variant="accent" size="default" className="rounded-xl px-5 font-medium shrink-0">
                {t("index.hero.getAdvice")}
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </motion.form>

          {/* Quick Click Prompts */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto text-xs text-primary-foreground/70 mb-10">
            <span className="text-primary-foreground/50 font-medium">{t("index.hero.tryAsking")}</span>
            {popularSearches.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => navigate(`/get-help?q=${encodeURIComponent(item)}`)}
                className="px-3 py-1 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 border border-primary-foreground/15 text-primary-foreground/90 transition-all text-xs"
              >
                "{item}"
              </button>
            ))}
          </div>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link to="/get-help">
              <Button variant="heroOutline" size="xl" className="w-full sm:w-auto font-semibold shadow-soft group">
                {t("index.hero.commandCenter")}
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/templates">
              <Button
                variant="ghost"
                size="xl"
                className="w-full sm:w-auto text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
              >
                {t("index.hero.browseDrafts")}
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Trust & Architecture Metrics Strip */}
      <div className="mt-16 pt-8 border-t border-primary-foreground/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-center">
            <div className="p-3">
              <div className="text-2xl font-bold text-accent">40+</div>
              <div className="text-xs text-primary-foreground/70 mt-0.5">{t("index.metrics.statutesIndexed")}</div>
            </div>
            <div className="p-3">
              <div className="text-2xl font-bold text-teal-light">BNS 2023</div>
              <div className="text-xs text-primary-foreground/70 mt-0.5">{t("index.metrics.updatedCode")}</div>
            </div>
            <div className="p-3">
              <div className="text-2xl font-bold text-accent">{t("index.metrics.clientSide")}</div>
              <div className="text-xs text-primary-foreground/70 mt-0.5">{t("index.metrics.zeroRetention")}</div>
            </div>
            <div className="p-3">
              <div className="text-2xl font-bold text-teal-light">{t("index.metrics.languages")}</div>
              <div className="text-xs text-primary-foreground/70 mt-0.5">{t("index.metrics.languageList")}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PillarsSection = () => {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: MessageCircle,
      title: t("index.pillars.advisor.title"),
      badge: t("index.pillars.advisor.badge"),
      description: t("index.pillars.advisor.desc"),
      link: "/get-help?tab=chat",
      cta: t("index.pillars.advisor.cta"),
    },
    {
      icon: Search,
      title: t("index.pillars.search.title"),
      badge: t("index.pillars.search.badge"),
      description: t("index.pillars.search.desc"),
      link: "/get-help?tab=search",
      cta: t("index.pillars.search.cta"),
    },
    {
      icon: ShieldAlert,
      title: t("index.pillars.radar.title"),
      badge: t("index.pillars.radar.badge"),
      description: t("index.pillars.radar.desc"),
      link: "/get-help?tab=scan",
      cta: t("index.pillars.radar.cta"),
    },
    {
      icon: FileText,
      title: t("index.pillars.contract.title"),
      badge: t("index.pillars.contract.badge"),
      description: t("index.pillars.contract.desc"),
      link: "/get-help?tab=upload",
      cta: t("index.pillars.contract.cta"),
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
            {t("index.pillars.badge")}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            {t("index.pillars.title")}
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            {t("index.pillars.desc")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {pillars.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all border border-border/60 hover:border-accent/40 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <Link to={item.link}>
                <Button variant="outline" size="sm" className="w-full text-xs font-medium justify-between group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TechStackShowcase = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-secondary/30 border-y border-border/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
              <Cpu className="w-3.5 h-3.5 text-accent" />
              <span>{t("index.tech.badge")}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              {t("index.tech.title")}
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              {t("index.tech.desc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
              <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center mb-4 text-accent">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-foreground text-base mb-2">{t("index.tech.card1.title")}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t("index.tech.card1.desc")}
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
              <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center mb-4 text-accent">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-foreground text-base mb-2">{t("index.tech.card2.title")}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t("index.tech.card2.desc")}
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
              <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center mb-4 text-accent">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-foreground text-base mb-2">{t("index.tech.card3.title")}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t("index.tech.card3.desc")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CommonIssuesSection = () => {
  const { t } = useLanguage();

  const issues = [
    { title: t("index.issues.rent"), emoji: "🏠", path: "/topics/rent-housing" },
    { title: t("index.issues.scams"), emoji: "🚨", path: "/topics/scams-fraud" },
    { title: t("index.issues.jobs"), emoji: "💼", path: "/topics/employment" },
    { title: t("index.issues.consumer"), emoji: "🛍️", path: "/topics/consumer" },
    { title: t("index.issues.fir"), emoji: "📋", path: "/topics/police-fir" },
    { title: t("index.issues.contracts"), emoji: "📝", path: "/topics/contracts" },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            {t("index.issues.title")}
          </h2>
          <p className="text-base text-muted-foreground">
            {t("index.issues.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
          {issues.map((issue, index) => (
            <motion.div
              key={issue.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to="/topics"
                className="block bg-card rounded-2xl p-5 text-center shadow-soft hover:shadow-card border border-border hover:border-accent/50 transition-all group"
              >
                <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform">
                  {issue.emoji}
                </span>
                <span className="text-xs md:text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                  {issue.title}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/topics">
            <Button variant="outline" size="lg" className="rounded-xl">
              {t("index.issues.allModules")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <PillarsSection />
      <TechStackShowcase />
      <CommonIssuesSection />
    </Layout>
  );
};

export default Index;
