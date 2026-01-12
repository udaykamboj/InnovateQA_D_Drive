import React from "react";

interface JSONLDProps {
  data: any;
}

export default function JSONLD({ data }: JSONLDProps) {
  if (!data) return null;

  return (
    <script
      type="application/ld+json"
      // rendered on the server; safe to stringify here
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
