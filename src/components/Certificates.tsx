import { ArrowUpRight, ChevronDown } from "lucide-react";
import { certificateGroups } from "@/lib/certificatesData";

const Certificates = () => {
  const total = certificateGroups.reduce(
    (count, group) => count + group.certificates.length,
    0,
  );

  return (
    <section id="certificates" className="py-20 md:py-28 section-rule">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3 font-medium">
              Learning
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Certificates
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              {total} certifications. Open a group to see them; where a credential is
              online, the title links to it.
            </p>
          </div>

          <div className="border-b border-border/80">
            {certificateGroups.map((group) => (
              <details key={group.title} className="group border-t border-border/80">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-xl md:text-2xl font-semibold text-foreground">
                    {group.title}
                  </span>
                  <span className="flex shrink-0 items-center gap-3 text-sm text-primary">
                    {group.certificates.length}
                    <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                  </span>
                </summary>

                <ul className="grid gap-x-10 gap-y-4 pb-6 md:grid-cols-2">
                  {group.certificates.map((certificate) => (
                    <li key={certificate.title} className="text-sm leading-6">
                      {certificate.url ? (
                        <a
                          href={certificate.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-foreground hover:text-primary transition-colors"
                        >
                          {certificate.title}
                          <ArrowUpRight className="inline w-4 h-4 ml-1 text-primary" />
                        </a>
                      ) : (
                        <span className="font-medium text-foreground">
                          {certificate.title}
                        </span>
                      )}
                      <p className="text-muted-foreground">
                        {[certificate.issuer, certificate.date].filter(Boolean).join(" · ")}
                      </p>
                      {certificate.note && (
                        <p className="text-muted-foreground">{certificate.note}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
