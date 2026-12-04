import Link from "next/link";
import { Badge, Progress } from "@/components/ui";
import { levelLabel } from "@/lib/format";

export interface CourseSummary {
  id: number;
  title: string;
  slug: string;
  tagline: string;
  level: string;
  durationWeeks: number;
  coverImage: string | null;
  categoryName: string;
  instructorName: string;
  enrollmentCount?: number;
  isFeatured?: boolean;
  isPublished?: boolean;
  isFree?: boolean;
  source?: string | null;
  externalUrl?: string | null;
  curationBadge?: string | null;
  progress?: { total: number; completed: number; percent: number };
}

export function CourseCard({ course, href }: { course: CourseSummary; href?: string }) {
  const isExternalFree = course.isFree && course.externalUrl;

  return (
    <Link
      href={isExternalFree ? course.externalUrl! : (href ?? `/courses/${course.id}`)}
      {...(isExternalFree ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-charcoal transition duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-[0_20px_50px_-20px_rgba(201,162,77,0.25)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-charcoal via-slate to-ink p-6 flex flex-col justify-between border-b border-line">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,162,77,0.15),transparent_50%)]" />
        <div className="flex items-start justify-between gap-2 relative z-10">
          <Badge tone={course.isFree ? "green" : "gold"}>
            {course.isFree ? (course.curationBadge || course.source || "Free Gem") : course.categoryName.split(" – ")[0]}
          </Badge>
          {course.isPublished === false && <Badge tone="red">Draft</Badge>}
        </div>
        <div className="relative z-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold/85">
            {course.isFree ? `Curated from ${course.source || "Internet"}` : "ScriptLab Masterclass"}
          </p>
          <p className="mt-1 font-display text-xl font-medium leading-tight text-ivory line-clamp-2">{course.title}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted">
          <span>{levelLabel[course.level] ?? course.level}</span>
          <span>·</span>
          <span>{course.durationWeeks} weeks</span>
        </div>
        <h3 className="mt-2 font-display text-xl leading-snug text-ivory transition group-hover:text-gold-soft">{course.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{course.tagline}</p>
        <div className="mt-auto pt-4">
          {course.progress ? (
            <div>
              <div className="mb-1.5 flex justify-between text-xs text-muted">
                <span>{course.progress.completed}/{course.progress.total} lessons</span>
                <span className="text-gold-soft">{course.progress.percent}%</span>
              </div>
              <Progress value={course.progress.percent} />
            </div>
          ) : course.isFree ? (
            <div className="flex items-center justify-between text-xs text-gold-soft font-medium">
              <span>Free External Resource</span>
              <span className="underline group-hover:translate-x-0.5 transition">Visit Source ↗</span>
            </div>
          ) : (
            <div className="flex items-center justify-between text-xs text-muted">
              <span>with {course.instructorName}</span>
              {course.enrollmentCount !== undefined && <span>{course.enrollmentCount} enrolled</span>}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
