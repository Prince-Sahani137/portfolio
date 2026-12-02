import { BracketHeading } from "@/components/bracket-heading";
import { FriendCard } from "@/components/friends";
import { pageMetadata } from "@/lib/seo";
import { friends, hasFriends } from "@/lib/site";

export const metadata = pageMetadata({
  title: friends.title,
  path: "/friends",
  description: `${friends.subtitle} The people behind the projects.`,
  noindex: !hasFriends,
});

export default function FriendsPage() {
  return (
    <main className="flex flex-col gap-6">
      <BracketHeading
        as="h1"
        title={friends.title}
        subtitle={friends.subtitle}
        right={<span className="text-muted-foreground">[ {friends.list.length} people ]</span>}
      />
      {hasFriends ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {friends.list.map((f) => (
            <FriendCard key={f.name} friend={f} />
          ))}
        </div>
      ) : (
        <p className="box p-6 text-xs text-muted-foreground">
          Nobody here yet. Add friends in <code>site.config.ts</code> under <code>friends.list</code>.
        </p>
      )}
    </main>
  );
}
