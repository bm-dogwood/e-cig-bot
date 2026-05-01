import Script from "next/script";

interface SEOPageLayoutProps {
  children: React.ReactNode;
  schemas: object[];
}

export default function SEOPageLayout({ children, schemas }: SEOPageLayoutProps) {
  return (
    <>
      {schemas.map((schema, i) => (
        <Script
          key={i}
          id={`schema-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          strategy="beforeInteractive"
        />
      ))}
      <main className="seo-page">
        {children}
      </main>
    </>
  );
}
