import { getCollections } from "@/lib/queries";
import { SidebarClient } from "@/components/sidebar-client";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const allCollections = await getCollections();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-16">
      <div className="flex gap-10 lg:gap-14">
        <SidebarClient allCollections={allCollections} />

        <main className="min-w-0 flex-1" id="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}