/** Structured data block (server-rendered). */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const base = "https://middletonandovertonsportsfc.com";

/** Breadcrumb + WebPage graph used by the original inner pages. */
export function pageGraph(opts: { path: string; name: string; description: string; crumb: string }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${base}${opts.path}#webpage`,
        url: `${base}${opts.path}`,
        name: opts.name,
        description: opts.description,
        isPartOf: { "@id": `${base}/#website` },
        about: { "@id": `${base}/#club` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
          { "@type": "ListItem", position: 2, name: opts.crumb, item: `${base}${opts.path}` },
        ],
      },
    ],
  };
}
