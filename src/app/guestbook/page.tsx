import { BracketHeading } from "@/components/bracket-heading";
import { Guestbook } from "@/components/guestbook";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Guestbook",
  path: "/guestbook",
  description: "Say hi, leave a trace, or drop a tiny note from your corner of the internet.",
});

export default function GuestbookPage() {
  return (
    <main className="flex flex-col gap-6">
      <BracketHeading as="h1" title="Guestbook" subtitle="Leave a message, say hi!" />
      <Guestbook />
    </main>
  );
}
