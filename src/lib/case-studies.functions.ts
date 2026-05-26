import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export type PublicCaseStudy = {
  id: string;
  slug: string;
  title: string;
  client: string;
  tagline: string | null;
  role: string | null;
  year: string | null;
  duration: string | null;
  cover_image_url: string | null;
  accent_color: string | null;
  overview: string | null;
  challenge: string | null;
  solution: string | null;
  outcome: string | null;
  display_order: number;
  published_at: string | null;
};

export type PublicMetric = {
  id: string;
  value: number;
  prefix: string | null;
  suffix: string | null;
  label: string;
  sublabel: string | null;
  display_order: number;
};

export type PublicImage = {
  id: string;
  image_url: string;
  caption: string | null;
  kind: "gallery" | "inline" | "fullbleed";
  display_order: number;
};

export const listPublishedCaseStudies = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicCaseStudy[]> => {
    const { data, error } = await supabaseAdmin
      .from("case_studies")
      .select(
        "id, slug, title, client, tagline, role, year, duration, cover_image_url, accent_color, overview, challenge, solution, outcome, display_order, published_at",
      )
      .eq("status", "published")
      .order("display_order", { ascending: true })
      .order("published_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  },
);

const slugInput = (input: unknown) => z.object({ slug: z.string().min(1).max(255) }).parse(input);

export const getCaseStudyBySlug = createServerFn({ method: "GET" })
  .inputValidator(slugInput)
  .handler(async ({ data }) => {
    const { data: study, error } = await supabaseAdmin
      .from("case_studies")
      .select(
        "id, slug, title, client, tagline, role, year, duration, cover_image_url, accent_color, overview, challenge, solution, outcome, display_order, published_at",
      )
      .eq("slug", data.slug)
      .eq("status", "published")
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!study) return null;

    const [{ data: metrics, error: mErr }, { data: images, error: iErr }, { data: nextRow }] =
      await Promise.all([
        supabaseAdmin
          .from("case_study_metrics")
          .select("id, value, prefix, suffix, label, sublabel, display_order")
          .eq("case_study_id", study.id)
          .order("display_order"),
        supabaseAdmin
          .from("case_study_images")
          .select("id, image_url, caption, kind, display_order")
          .eq("case_study_id", study.id)
          .order("display_order"),
        supabaseAdmin
          .from("case_studies")
          .select("slug, title, client, cover_image_url")
          .eq("status", "published")
          .neq("id", study.id)
          .order("display_order", { ascending: true })
          .limit(1)
          .maybeSingle(),
      ]);
    if (mErr) throw new Error(mErr.message);
    if (iErr) throw new Error(iErr.message);

    return {
      study: study as PublicCaseStudy,
      metrics: (metrics ?? []) as PublicMetric[],
      images: (images ?? []) as PublicImage[],
      next: nextRow as
        | { slug: string; title: string; client: string; cover_image_url: string | null }
        | null,
    };
  });