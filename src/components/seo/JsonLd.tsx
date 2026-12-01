interface JsonLdProps {
  data: Record<string, unknown> | null;
}

/**
 * Renders structured data JSON-LD safely inside server-rendered HTML.
 */
export function JsonLd({ data }: JsonLdProps) {
  if (!data) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
