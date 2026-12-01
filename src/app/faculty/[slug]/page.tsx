import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbJsonLd,
  buildFacultyPersonJsonLd,
} from "@/lib/seo/schema";
import { ArrowLeft, Award, BookOpen, GraduationCap } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { Badge } from "@/components/ui/Badge";
import { CTABlock } from "@/components/ui/CTABlock";
import { getAllFaculty, getSiteSettings } from "@/lib/content/repository";

interface FacultyProfilePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllFaculty().map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({
  params,
}: FacultyProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = getAllFaculty().find((f) => f.slug === slug);
  if (!member) return { title: "Faculty Profile Not Found" };
  return buildPageMetadata({
    title: `${member.name} — ${member.role}`,
    description: member.bio,
    path: `/faculty/${member.slug}/`,
  });
}

export default async function FacultyProfilePage({
  params,
}: FacultyProfilePageProps) {
  const { slug } = await params;
  const member = getAllFaculty().find((f) => f.slug === slug);
  if (!member) notFound();

  const site = getSiteSettings();
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Faculty", href: "/faculty/" },
    { label: member.name },
  ] as const;

  return (
    <SiteLayoutShell>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          site,
          breadcrumbs,
          `/faculty/${member.slug}/`
        )}
      />
      <JsonLd data={buildFacultyPersonJsonLd(site, member)} />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow={member.role}
        title={member.name}
        description={member.subject}
      />

      <Section surface="paper" bordered>
        <Container width="wide">
          <div className="grid grid-safe gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="surface-paper overflow-hidden rounded-2xl">
                <div className="aspect-[4/4] w-full bg-sand">
                  <Image
                    src={member.photoUrl}
                    alt={member.photoAlt}
                    width={440}
                    height={440}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="space-y-2 p-5">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="teal">{member.subject}</Badge>
                    {!member.verified ? (
                      <Badge variant="verify">Profile Placeholder</Badge>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <div className="surface-paper rounded-2xl p-6 sm:p-8">
                <h2 className="type-h2">Academic Introduction</h2>
                <p className="type-body mt-3 text-ink-muted">{member.bio}</p>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-sand-border pt-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-sand-border bg-ivory p-4">
                    <dt className="flex items-center gap-2 text-xs font-bold text-navy uppercase">
                      <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
                      Qualification
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-ink">
                      {member.qualification}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-sand-border bg-ivory p-4">
                    <dt className="flex items-center gap-2 text-xs font-bold text-navy uppercase">
                      <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
                      Experience
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-ink">
                      {member.experience}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-sand-border bg-ivory p-4 sm:col-span-2">
                    <dt className="flex items-center gap-2 text-xs font-bold text-navy uppercase">
                      <Award className="h-4 w-4 text-saffron-ink" aria-hidden="true" />
                      Teaching Specialty &amp; Milestones
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-ink">
                      {member.specialty}
                      {member.achievementsNote
                        ? ` — ${member.achievementsNote}`
                        : ""}
                    </dd>
                  </div>
                </dl>
              </div>

              <Link
                href="/faculty/"
                className="touch-target-y inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Faculty</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <CTABlock site={site} />
    </SiteLayoutShell>
  );
}
