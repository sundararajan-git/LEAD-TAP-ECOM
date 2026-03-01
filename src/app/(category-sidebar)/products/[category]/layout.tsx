
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategory } from "@/lib/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categoryParam } = await params;
  const urlDecoded = decodeURIComponent(categoryParam);
  const category = await getCategory(urlDecoded);

  if (!category) return notFound();

  const examples = category.subcollections
    .slice(0, 2)
    .map((s) => s.name)
    .join(", ");

  const description = `Discover handcrafted ${category.name.toLowerCase()} at Crookeries. Explore curated selections including ${examples}, designed with sustainability and timeless aesthetics in mind.`;

  const url = `https://crookeries.com/${category.slug}`;

  return {
    title: `${category.name} | Crookeries`,
    description,

    openGraph: {
      title: `${category.name} | Crookeries`,
      description,
      url,
      siteName: "Crookeries",
      images: [
        {
          url: `${url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${category.name} – Crookeries`,
        },
      ],
      locale: "en_US",
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: `${category.name} | Crookeries`,
      description,
      images: [`${url}/opengraph-image`],
    },

    alternates: {
      canonical: url,
    },
  };
}

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}