import { getCollection } from "astro:content";

const LATEST_COUNT = 3;

export async function getLatest(
  collection: "writing" | "research" | "projects",
  limit = LATEST_COUNT,
  includeDrafts = false
) {
  const entries = await getCollection(collection);

  return entries
    .filter((entry) => includeDrafts || !entry.data.draft)
    .sort(
      (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
    )
    .slice(0, limit);
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });