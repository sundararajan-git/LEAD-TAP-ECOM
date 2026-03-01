import { Link } from "@/components/ui/link";
import { db } from "@/db";
import { collections } from "@/db/schema";
import { getCollectionDetails } from "@/lib/queries";
import Image from "next/image";

export async function generateStaticParams() {
  return await db.select({ collection: collections.slug }).from(collections);
}

export default async function CollectionPage(props: {
  params: Promise<{ collection: string }>;
}) {
  const collectionName = decodeURIComponent(
    (await props.params).collection
  );

  const collectionsData = await getCollectionDetails(collectionName);

  return (
    <div className="space-y-20">

      {collectionsData.map((collection) => (
        <section key={collection.name} className="space-y-12">

          <div className="text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition">
              Home
            </Link>{" "}
            /{" "}
            <span className="text-foreground">{collection.name}</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              {collection.name}
            </h1>
            <p className="max-w-2xl text-muted-foreground">
              Explore carefully curated pieces from our {collection.name.toLowerCase()} collection,
              designed with timeless simplicity and natural textures.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {collection.categories.map((category, index) => (
              <Link
                key={category.name}
                href={`/products/${category.slug}`}
                prefetch
                className="group space-y-4 rounded-2xl bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-2xl bg-background">
                  <Image
                    src={category.image_url ?? "/placeholder.svg"}
                    alt={category.name}
                    fill
                    sizes="112px"
                    priority={index < 6}
                    className="object-contain transition duration-300 group-hover:scale-105"
                  />
                </div>

                <span className="block text-sm font-medium transition group-hover:text-accent">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>

        </section>
      ))}

    </div>
  );
}