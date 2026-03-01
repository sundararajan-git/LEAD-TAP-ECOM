import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getCategory } from "@/lib/queries";

export const runtime = "edge";

export const alt = "Crookeries Category";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image(props: {
  params: Promise<{ category: string }>;
}) {
  const { category: categoryParam } = await props.params;
  const urlDecodedCategory = decodeURIComponent(categoryParam);

  const category = await getCategory(urlDecodedCategory);
  if (!category) return notFound();

  const examples = category.subcollections
    .slice(0, 2)
    .map((s) => s.name)
    .join(", ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg, #F4EFEA 0%, #E9E1D8 100%)",
          padding: "80px",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 600,
            letterSpacing: "2px",
            color: "#4B5D4A",
          }}
        >
          CROOKERIES
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "60px",
          }}
        >
          <div
            style={{
              width: "320px",
              height: "320px",
              background: "#ffffff",
              borderRadius: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
            }}
          >
            <img
              src={category.image_url ?? "/placeholder.svg"}
              alt={category.name}
              style={{
                width: "85%",
                objectFit: "contain",
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div
              style={{
                fontSize: 64,
                fontWeight: 700,
                color: "#2F3A2F",
              }}
            >
              {category.name}
            </div>

            <div
              style={{
                fontSize: 28,
                color: "#5F6D5F",
                maxWidth: "600px",
                lineHeight: 1.4,
              }}
            >
              Explore curated pieces including {examples} and more —
              thoughtfully crafted for timeless living.
            </div>
          </div>
        </div>

        <div
          style={{
            fontSize: 20,
            color: "#6F786F",
          }}
        >
          Sustainable • Minimal • Handcrafted
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}