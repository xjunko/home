import type { ChangelogEntries } from "./types";

export const CHANGELOGS: ChangelogEntries[] = [
    {
        date: "12-12-2026",
        description: "moved layout elements and fixed the mascot",
        changes: [
            "moved the mascot to a fixed position at the bottom right",
            "moved the navigation header to the left side",
            "centered the main content",
        ],
    },
    {
        date: "11-12-2026",
        description: "redesigned the navigation header to be vertical",
    },
    {
        date: "10-12-2026",
        description: "moved cdn links from tixte to beatrice",
    },
    {
        date: "08-11-2026",
        description: "added @chan plugins, status widgets, and a Shiki theme",
        changes: [
            "added image, video, and colored-text tags for @chan posts",
            "added Discord and Last.fm status widgets to the sidebar",
            "set the Shiki code block theme to vitesse-black",
            "widened /about/ and /net/ by removing their sidebars",
            "made the latest @chan post scroll in the sidebar",
        ],
    },
    {
        date: "04-10-2026",
        description: "added sidebar webtiles and a make target list",
        changes: [
            "embedded the webtiles widget in the sidebar",
            "make now prints the available targets",
        ],
    },
    {
        date: "07-09-2026",
        description: "added dd-mm-yyyy dates and a make setup target",
        changes: [
            "content dates now accept dd-mm-yyyy as well as unix timestamps",
            "make setup installs dependencies with bun",
        ],
    },
    {
        date: "13-05-2026",
        description: "improved @chan and added video support",
        changes: [
            "added video embeds to @chan posts",
            "reworked @chan styling for wide screens and mobile",
            "simplified the content collection schemas",
        ],
    },
    {
        date: "12-05-2026",
        description: "rewrote the site in Astro and TypeScript",
        changes: [
            "replaced the Go generator with Astro",
            "moved pages and components into .astro files",
            "moved posts into Astro content collections",
            "added compatibility for old hotlink URLs",
            "updated to Astro 6",
        ],
    },
    {
        date: "22-12-2025",
        description: "added instant.page and lain channel styling",
        changes: [
            "added instant.page to prefetch pages before clicks",
            "added a lain banner to the bottom of @chan",
            "sidebar now shows rendered markdown previews for @chan",
            "updated web buttons and /net/ links",
        ],
    },
    {
        date: "01-08-2025",
        description: "added /kys/, site internals, and mobile channel styling",
        changes: [
            "added the /kys/ plushie page",
            "added site internals links to /net/",
            "added mobile styling for @chan",
            "added support for channel-like pages",
        ],
    },
    {
        date: "24-06-2025",
        description: "added /404 and media metadata caching",
        changes: [
            "added a custom 404 page",
            "media embeds now cache MIME types and dimensions",
            "added media width metadata for embeds",
        ],
    },
    {
        date: "02-04-2025",
        description: "added blog-writer and Makefile builds",
        changes: [
            "added a blog-writer page for composing posts",
            "moved the build into a Makefile",
            "converted kafu images from PNG to WebP",
        ],
    },
    {
        date: "30-01-2025",
        description: "added mobile support and Monogatari backgrounds",
        changes: [
            "added a responsive mobile layout",
            "added Monogatari character backgrounds",
            "restored the music player",
            "added images and credits to /about/",
        ],
    },
    {
        date: "29-01-2025",
        description: "redesigned the site (V3) and added webrings",
        changes: [
            "rebuilt the site with the V3 layout",
            "added Touhou and Retronaut webrings",
            "added a nekoweb follow button",
            "added Last.fm and GitHub links to /about/",
            "reorganized the web buttons",
        ],
    },
    {
        date: "30-12-2024",
        description: "rewrote the site generator in Go",
        changes: [
            "ported the V generator to Go",
            "split templates into route, widget, and decoration files",
            "reimplemented the channel, note, media, Spotify, and YouTube processors",
        ],
    },
    {
        date: "16-12-2024",
        description: "moved from konno.ovh to kafu.ovh",
        changes: [
            "updated config, redirects, feeds, and asset URLs",
        ],
    },
    {
        date: "18-06-2024",
        description: "moved /blog/ to /chan/",
        changes: [
            "renamed the blog route to /chan/",
            "updated feeds and internal links",
        ],
    },
    {
        date: "11-02-2024",
        description: "rewrote Kyouko in V",
        changes: [
            "ported Kyouko from Python to V",
            "added metadata tokens for title, thumbnail, tags, and outer",
            "split output into blog pages and static pages",
        ],
    },
    {
        date: "26-11-2023",
        description: "added microblogging and syntax highlighting",
        changes: [
            "added microblog posts to Kyouko",
            "added per-post custom CSS",
            "added Prism syntax highlighting",
        ],
    },
    {
        date: "14-11-2023",
        description: "redesigned the site and introduced Kyouko",
        changes: [
            "rebuilt the layout with static CSS",
            "added Kyouko, a Python page generator",
            "moved pages to markdown",
            "added blog, stuff, and redirect pages",
        ],
    },
    {
        date: "17-09-2022",
        description: "redesigned the site with a Junko theme",
        changes: [
            "replaced the Yuzumi artwork with Junko",
            "rewrote the layout and contact page styles",
        ],
    },
    {
        date: "24-03-2022",
        description: "redesigned the site with a Yuzumi theme",
        changes: [
            "added a Yuzumi-themed layout",
            "added a contact page",
            "switched the font to Unifont",
        ],
    },
    {
        date: "05-07-2021",
        description: "redesigned the site with icons and a footer",
        changes: [
            "added a centered avatar and links grid",
            "added Discord and other social links",
            "added Bootstrap icons and a footer",
            "added a full-screen background image",
        ],
    },
    {
        date: "26-09-2020",
        description: "launched the website",
        changes: [
            "created the first page",
            "set up the custom domain with CNAME",
        ],
    },
];
