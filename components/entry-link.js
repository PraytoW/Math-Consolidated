import Link from "next/link";
import { getEntryHref } from "@/lib/data";

export function EntryLink({ entry, children }) {
  return (
    <Link href={getEntryHref(entry)} className="text-link">
      {children}
    </Link>
  );
}
