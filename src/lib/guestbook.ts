export type GuestbookEntry = {
  id: string;
  name: string;
  message: string;
  website?: string | null;
  createdAt: string;
};
