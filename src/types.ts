import type { CollectionEntry } from "astro:content";

export type MascotID = "ononoki" | "araragi" | "cover" | "nadeko" | "hanekawa";

export type BlogEntries = CollectionEntry<"blog_entries"> & {
	preview: string;
};

export type ChannelEntries = CollectionEntry<"channel_entries"> & {};

export type ChangelogEntries = {
	date: string,
	description: string,
	changes?: string[],
};