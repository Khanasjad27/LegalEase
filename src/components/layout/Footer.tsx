import { Link } from "react-router-dom";
import { Scale, Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                <Scale className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">
                Legal<span className="text-teal-light">Ease</span>
              </span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">{t("footer.quickLinks")}</h4>
            <ul className="space-y-2">
              {[
                { href: "/get-help", label: t("nav.getLegalHelp") },
                { href: "/topics", label: t("nav.legalTopics") },
                { href: "/templates", label: t("nav.legalTemplates") },
                { href: "/how-it-works", label: t("nav.howItWorks") },
                { href: "/legal-bridge", label: t("nav.legalBridge") },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Common Issues */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">{t("footer.commonIssues")}</h4>
            <ul className="space-y-2">
              {[
                { name: t("index.issues.rent"), href: "/topics/rent-housing" },
                { name: t("index.issues.scams"), href: "/topics/scams-fraud" },
                { name: t("index.issues.jobs"), href: "/topics/employment" },
                { name: t("index.issues.consumer"), href: "/topics/consumer" },
              ].map((topic) => (
                <li key={topic.href}>
                  <Link
                    to={topic.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors"
                  >
                    {topic.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">{t("footer.about")}</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors"
                >
                  {t("footer.ourStory")}
                </Link>
              </li>
              <li>
                <span className="text-primary-foreground/70 text-sm">
                  {t("footer.clientFirst")}
                </span>
              </li>
              <li>
                <span className="text-primary-foreground/70 text-sm">
                  {t("footer.openSource")}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="bg-primary-foreground/5 rounded-xl p-4 mb-8">
            <p className="text-primary-foreground/60 text-xs leading-relaxed text-center">
              {t("footer.disclaimer")}
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
            <p>{t("footer.copyright")}</p>
            <p className="flex items-center gap-1">
              {t("footer.madeFor")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
