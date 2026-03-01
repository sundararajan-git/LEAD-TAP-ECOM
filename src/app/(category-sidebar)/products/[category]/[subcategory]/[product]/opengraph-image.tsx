import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getProductDetails } from "@/lib/queries";

export const runtime = "edge";

export const alt = "Crookeries Product";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image(props: {
  params: Promise<{
    product: string;
    subcategory: string;
    category: string;
  }>;
}) {
  const { product } = await props.params;
  const urlDecodedProduct = decodeURIComponent(product);

  const productData = await getProductDetails(urlDecodedProduct);
  if (!productData) return notFound();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "linear-gradient(135deg, #F4EFEA 0%, #E9E1D8 100%)",
        }}
      >
        <div
          style={{
            fontSize: 30,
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
              width: "340px",
              height: "340px",
              borderRadius: "32px",
              backgroundColor: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 25px 70px rgba(0,0,0,0.08)",
            }}
          >
            <img
              src={productData.image_url ?? "/placeholder.svg"}
              alt={productData.name}
              style={{
                width: "85%",
                objectFit: "contain",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              maxWidth: "600px",
            }}
          >
            <div
              style={{
                fontSize: 64,
                fontWeight: 700,
                color: "#2F3A2F",
              }}
            >
              {productData.name}
            </div>

            <div
              style={{
                fontSize: 26,
                color: "#5F6D5F",
                lineHeight: 1.4,
              }}
            >
              {productData.description.slice(0, 140)}...
            </div>

            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: "#4B5D4A",
              }}
            >
              ${parseFloat(productData.price).toFixed(2)}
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