import type { Metadata } from "next";

// The gallery page itself is a client component (filter buttons), so its
// SEO title/description live here — without this it inherited the generic
// homepage title.
export const metadata: Metadata = {
  title: "Gallery — GlossnGrace Nails",
  description:
    "French, chrome, floral and bridal nail looks from GlossnGrace Nails. Like a look? Book that service online in under a minute.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery — GlossnGrace Nails",
    description: "Looks we love — French, chrome, floral and bridal nails.",
    type: "website",
    url: "/gallery",
    images: [
      {
        url: "/images/french.webp",
        alt: "Classic French manicure with white tips",
      },
    ],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
