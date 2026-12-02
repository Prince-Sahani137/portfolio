import { BracketHeading } from "@/components/bracket-heading";
import { pageMetadata } from "@/lib/seo";
import { gallery, hasGallery } from "@/lib/site";
import { imageSize } from "@/lib/image-size";

export const metadata = pageMetadata({
  title: gallery.title,
  path: "/gallery",
  description: gallery.subtitle,
  noindex: !hasGallery,
});

export default function GalleryPage() {
  return (
    <main className="flex flex-col gap-6">
      <BracketHeading
        as="h1"
        title={gallery.title}
        subtitle={`${gallery.subtitle} ${gallery.emoji}`}
        right={<span className="text-muted-foreground">[ {gallery.items.length} photos ]</span>}
      />
      {hasGallery ? (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.items.map((item) => {
            // Natural size keeps portraits tall and landscapes wide.
            const size = imageSize(item.src);
            return (
              <figure
                key={item.src}
                data-reveal
                className="box spotlight mb-4 break-inside-avoid p-1.5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  width={size?.width}
                  height={size?.height}
                  className="h-auto w-full"
                />
                <figcaption className="mt-1.5 border-t border-line pt-1.5 text-center text-xs text-muted-foreground">
                  {item.caption ?? item.alt}
                </figcaption>
              </figure>
            );
          })}
        </div>
      ) : (
        <p className="box p-6 text-xs text-muted-foreground">
          No photos yet. Put images in <code>public/gallery/</code> and list them in{" "}
          <code>site.config.ts</code> under <code>gallery.items</code>.
        </p>
      )}
    </main>
  );
}
