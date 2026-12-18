import Link from "next/link";
import type { Dictionary, Locale } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icon";

interface LegalPageProps {
  locale: Locale;
  dict: Dictionary["legal"];
  kind: "privacy" | "terms";
}

/** Shared server-rendered layout for the Privacy Policy and Terms pages. */
export function LegalPage({ locale, dict, kind }: LegalPageProps) {
  const page = dict[kind];
  const isEn = locale === "en";
  const homeHref = isEn ? "/en" : "/";

  return (
    <article className="legal">
      <header className="legal-head">
        <div className="container-x">
          <p className="kicker">{isEn ? "Legal" : "المعلومات القانونية"}</p>
          <h1 className="legal-title mt-4">{page.title}</h1>
          <p className="legal-updated mt-3">{dict.updated}</p>
          <p className="section-lead mt-5">{page.intro}</p>
        </div>
      </header>

      <div className="container-x legal-body">
        <nav className="legal-toc card-soft" aria-label={isEn ? "On this page" : "محتويات الصفحة"}>
          <p className="legal-toc-title">{isEn ? "On this page" : "في هذه الصفحة"}</p>
          <ol>
            {page.sections.map((section, index) => (
              <li key={section.heading}>
                <a href={`#section-${index + 1}`}>
                  <span dir="ltr">{String(index + 1).padStart(2, "0")}</span>
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal-content">
          {page.sections.map((section, index) => (
            <Reveal
              as="section"
              key={section.heading}
              id={`section-${index + 1}`}
              className="legal-section"
            >
              <h2>
                <span className="legal-section-no" dir="ltr" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{section.heading}</span>
              </h2>
              {section.body.map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}
            </Reveal>
          ))}

          <div className="legal-back">
            <Link href={homeHref} className="btn btn-primary">
              <ArrowRightIcon className="legal-back-ico" />
              {dict.back}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
