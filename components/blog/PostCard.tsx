import Link from "next/link";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogPost } from "@/content/types";
import { formatDate } from "@/lib/format";
import { blogPath } from "@/lib/routes";

/** A blog post card for the /blog/ index. */
export function PostCard({ post, delay = 0 }: { post: BlogPost; delay?: number }) {
  return (
    <Reveal as="article" delay={delay}>
      <div className="group relative flex h-full flex-col gap-3 rounded-[30px] border border-line bg-card p-6 transition-colors duration-500 hover:border-coral/45 sm:p-8">
        <time dateTime={post.publishedAt} className="text-sm font-semibold text-coral">
          {formatDate(post.publishedAt)}
        </time>
        <h3 className="font-display text-[clamp(1.4rem,2vw,1.8rem)] font-semibold leading-tight tracking-[-0.03em]">
          <Link href={blogPath(post.slug)} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none">
            {post.h1}
          </Link>
        </h3>
        <p className="text-soft">{post.summary}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {post.tags.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
        <span className="text-[15px] font-semibold text-cream transition-colors group-hover:text-coral" aria-hidden>
          Read the post
        </span>
      </div>
    </Reveal>
  );
}
