import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Target, Users, Lightbulb, Code, Sparkles } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: Heart,
      title: t("about.values.empathy"),
      description: t("about.values.empathyDesc"),
    },
    {
      icon: Lightbulb,
      title: t("about.values.clarity"),
      description: t("about.values.clarityDesc"),
    },
    {
      icon: Users,
      title: t("about.values.youth"),
      description: t("about.values.youthDesc"),
    },
    {
      icon: Target,
      title: t("about.values.action"),
      description: t("about.values.actionDesc"),
    },
  ];

  const team = [
    { name: "LegalEase Project", role: "Open Source Initiative", avatar: "⚖️" },
  ];

  return (
    <Layout>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary to-navy-light py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground/90 text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span>{t("about.tag")}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
              {t("about.title")}
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              {t("about.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                {t("about.mission.title")}
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {t("about.mission.desc")}
              </p>
            </motion.div>

            {/* What We Are / Aren't */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-teal-soft/50 rounded-2xl p-8 border border-teal/20"
              >
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-2xl">✓</span> {t("about.is.title")}
                </h3>
                <ul className="space-y-3 text-foreground/80">
                  <li>• {t("about.is.item1")}</li>
                  <li>• {t("about.is.item2")}</li>
                  <li>• {t("about.is.item3")}</li>
                  <li>• {t("about.is.item4")}</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-secondary/50 rounded-2xl p-8 border border-border"
              >
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-2xl">✗</span> {t("about.isNot.title")}
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li>• {t("about.isNot.item1")}</li>
                  <li>• {t("about.isNot.item2")}</li>
                  <li>• {t("about.isNot.item3")}</li>
                  <li>• {t("about.isNot.item4")}</li>
                </ul>
              </motion.div>
            </div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                {t("about.values.title")}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 shadow-card border border-border/50"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-soft flex items-center justify-center shrink-0">
                      <value.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Architecture & Engineering Highlights */}
      <section className="py-16 md:py-20 bg-secondary/20 border-t border-border/40">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
                Technical Highlights
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Built as a Production-Grade Legal AI System
              </h2>
              <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
                Engineered with modular, cloud-agnostic architecture suitable for real-world enterprise deployments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
              <div className="bg-card rounded-xl p-5 border border-border shadow-soft">
                <div className="text-xs font-bold text-accent uppercase tracking-wider mb-1">AI Architecture</div>
                <h4 className="font-semibold text-foreground text-base mb-2">Multi-Provider LLM Integration</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Direct client-side connectivity with Google Gemini 1.5/2.0 Flash, OpenAI GPT-4o-mini, and Groq Llama 3.3. Configurable via standard environment variables (<code className="bg-muted px-1 py-0.5 rounded text-[11px]">.env</code>).
                </p>
              </div>

              <div className="bg-card rounded-xl p-5 border border-border shadow-soft">
                <div className="text-xs font-bold text-accent uppercase tracking-wider mb-1">Reliability & Fault-Tolerance</div>
                <h4 className="font-semibold text-foreground text-base mb-2">Dual-Layer Knowledge Engine</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Features a rule-based Indian statutory knowledge engine (covering Model Tenancy Act, BNS 2023, IT Act Section 66D, Consumer Protection Act) guaranteeing 100% response uptime even without an active internet LLM connection.
                </p>
              </div>

              <div className="bg-card rounded-xl p-5 border border-border shadow-soft">
                <div className="text-xs font-bold text-accent uppercase tracking-wider mb-1">State & Storage</div>
                <h4 className="font-semibold text-foreground text-base mb-2">Zero-Dependency Local-First Storage</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Decoupled completely from external BaaS lock-in (Supabase/Lovable). Chat sessions, contract analyses, and legal template bookmarks are locally persisted with full JSON data export capabilities.
                </p>
              </div>

              <div className="bg-card rounded-xl p-5 border border-border shadow-soft">
                <div className="text-xs font-bold text-accent uppercase tracking-wider mb-1">Accessibility & i18n</div>
                <h4 className="font-semibold text-foreground text-base mb-2">Multilingual Speech Synthesis</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Browser-native speech recognition and localized Indian speech synthesis engine supporting real-time voice consultations in Marathi (mr-IN), Hindi (hi-IN), and English.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team / Project Note */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
              <Code className="w-3.5 h-3.5 text-accent" />
              <span>Full-Stack Open Source Project</span>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">
              LegalEase Project Team
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground mb-6">
              A comprehensive legal technology platform dedicated to demystifying the law for young Indian citizens.
            </p>

            <div className="inline-flex items-center justify-center gap-4 bg-card rounded-2xl p-5 shadow-card border border-border">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl text-primary-foreground font-bold">
                ⚖️
              </div>
              <div className="text-left">
                <h3 className="font-bold text-foreground text-base">LegalEase Platform</h3>
                <p className="text-xs text-muted-foreground">AI Legal Intelligence & Citizen Guidance</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-primary to-navy-light">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              {t("about.cta.title")}
            </h2>
            <p className="text-primary-foreground/80 mb-8">
              {t("about.cta.desc")}
            </p>
            <Link to="/get-help">
              <Button variant="heroOutline" size="xl" className="group">
                {t("nav.getLegalHelp")}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
