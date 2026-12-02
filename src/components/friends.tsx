import type { Friend } from "@/lib/site";

export function friendImage(f: Friend) {
  return f.image ?? (f.github ? `https://github.com/${f.github}.png?size=240` : undefined);
}

export function FriendCard({ friend }: { friend: Friend }) {
  const href = friend.href ?? (friend.github ? `https://github.com/${friend.github}` : undefined);
  const image = friendImage(friend);
  const body = (
    <>
      <span className="relative block aspect-[4/3] w-full overflow-hidden bg-muted">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={friend.name} loading="lazy" className="size-full object-cover" />
        ) : (
          <span className="flex size-full items-center justify-center text-3xl font-bold text-muted-foreground">
            {friend.name.slice(0, 1).toUpperCase()}
          </span>
        )}
      </span>
      <span className="mt-1.5 block truncate border-t border-line pt-1.5 text-center text-xs">
        {friend.name}
      </span>
    </>
  );
  const cls =
    "box spotlight block p-1.5 transition-colors hover:border-brand";
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" data-sfx="tap" data-sfx-hover="tick" className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}
