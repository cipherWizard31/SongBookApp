export const dynamic = 'force-dynamic';

import {
  Music,
  Tags,
  KeyRound,
  WifiOff,
  Share2,
  RefreshCw,
  Download,
  Smartphone,
  Info,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { theme } from '@/lib/theme';
import { PublicNavbar } from '@/components/public/PublicNavbar';
import { PhoneMockup } from '@/components/public/PhoneMockup';
import { FaqAccordion } from '@/components/public/FaqAccordion';

async function getPublicData() {
  try {
    const now = new Date();
    const [updates, announcements] = await Promise.all([
      prisma.appUpdate.findMany({
        where: { isActive: true },
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          version: true,
          minSupportedVersion: true,
          releaseNotes: true,
          storeUrl: true,
          createdAt: true,
        },
      }),
      prisma.announcement.findMany({
        where: {
          isActive: true,
          startsAt: { lte: now },
          OR: [{ endsAt: null }, { endsAt: { gte: now } }],
        },
        orderBy: { createdAt: 'desc' },
        take: 4,
        select: {
          id: true,
          title: true,
          message: true,
          type: true,
          createdAt: true,
        },
      }),
    ]);
    return { updates, announcements };
  } catch {
    return { updates: [], announcements: [] };
  }
}

const FEATURES = [
  {
    icon: Music,
    title: 'Song Library',
    description:
      'Discover and organize Ethiopian Protestant worship songs in one place.',
  },
  {
    icon: Tags,
    title: 'Kignit Organization',
    description:
      'Explore songs organized by Kignit and musical styles.',
  },
  {
    icon: KeyRound,
    title: 'Chord Transposition',
    description:
      'Adjust song chords to suit different musical keys.',
  },
  {
    icon: WifiOff,
    title: 'Offline Access',
    description:
      'Access previously synchronized songs without an internet connection.',
  },
  {
    icon: Share2,
    title: 'Song Sharing',
    description:
      'Share songs and setlists with other musicians.',
  },
  {
    icon: RefreshCw,
    title: 'Continuous Updates',
    description:
      'Receive new songs, improvements, and application updates.',
  },
];

export default async function HomePage() {
  const { updates, announcements } = await getPublicData();
  const [latestRelease, ...previousReleases] = updates;
  const hasValidDownload = Boolean(
    latestRelease?.storeUrl && latestRelease.storeUrl.startsWith('http')
  );

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: theme.colors.background.primary,
        color: theme.colors.text.primary,
      }}
    >
      <PublicNavbar />

      <main className="flex-1">
        {/* ── HERO SECTION ── */}
        <section
          id="home"
          className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-20 lg:py-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]">
                Your Worship Songs. Organized.
              </h1>

              <p
                className="text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed"
                style={{ color: theme.colors.text.secondary }}
              >
                Selah Kignit brings Ethiopian Protestant mezmur, Kignit
                classification, and real-time chord transposition together in a
                fast, offline-ready Android experience.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                {hasValidDownload ? (
                  <a
                    href={latestRelease!.storeUrl ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 text-sm font-semibold transition-colors w-full sm:w-auto"
                    style={{
                      backgroundColor: theme.colors.accent.primary,
                      color: theme.colors.accent.foreground,
                      borderRadius: theme.radii.inner,
                    }}
                  >
                    <Download className="h-4 w-4" />
                    <span>Download APK (v{latestRelease!.version})</span>
                  </a>
                ) : (
                  <a
                    href="#download"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 text-sm font-semibold transition-colors w-full sm:w-auto"
                    style={{
                      backgroundColor: theme.colors.accent.primary,
                      color: theme.colors.accent.foreground,
                      borderRadius: theme.radii.inner,
                    }}
                  >
                    <Smartphone className="h-4 w-4" />
                    <span>Get the Android App</span>
                  </a>
                )}

                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium transition-colors w-full sm:w-auto"
                  style={{
                    backgroundColor: theme.colors.background.secondary,
                    color: theme.colors.text.primary,
                    border: `1px solid ${theme.colors.border.subtle}`,
                    borderRadius: theme.radii.inner,
                  }}
                >
                  <span>Explore Features</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {latestRelease && (
                <p
                  className="text-xs font-medium tabular-nums"
                  style={{ color: theme.colors.text.muted }}
                >
                  Latest release v{latestRelease.version} · Android
                  {latestRelease.minSupportedVersion
                    ? ` · Min v${latestRelease.minSupportedVersion}`
                    : ''}
                </p>
              )}
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <PhoneMockup />
            </div>
          </div>
        </section>

        {/* ── FEATURES SECTION ── */}
        <section
          id="features"
          className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:py-24"
          style={{ borderTop: `1px solid ${theme.colors.border.subtle}` }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Built for worship teams and musicians
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: theme.colors.text.secondary }}
              >
                Every feature is designed to keep rehearsals focused and
                services uninterrupted, even without an internet connection.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4 pt-4"
                    style={{ borderTop: `1px solid ${theme.colors.border.subtle}` }}
                  >
                    <div
                      className="h-10 w-10 shrink-0 flex items-center justify-center"
                      style={{
                        backgroundColor: theme.colors.background.subtle,
                        borderRadius: theme.radii.inner,
                        color: theme.colors.accent.primary,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold">
                        {feature.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: theme.colors.text.secondary }}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── DOWNLOAD SECTION ── */}
        <section
          id="download"
          className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:py-20"
          style={{ borderTop: `1px solid ${theme.colors.border.subtle}` }}
        >
          <div
            className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            style={{
              backgroundColor: theme.colors.background.secondary,
              border: `1px solid ${theme.colors.border.subtle}`,
              borderRadius: theme.radii.outer,
            }}
          >
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  Download Selah Kignit
                </h2>
                {latestRelease && (
                  <span
                    className="px-2.5 py-1 text-xs font-semibold tabular-nums"
                    style={{
                      backgroundColor: theme.colors.background.subtle,
                      color: theme.colors.text.primary,
                      borderRadius: theme.radii.inner,
                    }}
                  >
                    v{latestRelease.version}
                  </span>
                )}
              </div>
              <p
                className="text-sm sm:text-base max-w-2xl leading-relaxed"
                style={{ color: theme.colors.text.secondary }}
              >
                {latestRelease?.releaseNotes ||
                  'Install the latest Android release directly on your device for full offline songbook and chord transposition support.'}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              {hasValidDownload ? (
                <a
                  href={latestRelease!.storeUrl ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 text-sm font-semibold transition-colors w-full lg:w-auto"
                  style={{
                    backgroundColor: theme.colors.accent.primary,
                    color: theme.colors.accent.foreground,
                    borderRadius: theme.radii.inner,
                  }}
                >
                  <Download className="h-4 w-4" />
                  <span>Download APK</span>
                </a>
              ) : (
                <span
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium"
                  style={{
                    backgroundColor: theme.colors.background.subtle,
                    color: theme.colors.text.secondary,
                    borderRadius: theme.radii.inner,
                  }}
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>Release Link Coming Soon</span>
                </span>
              )}
            </div>
          </div>
        </section>

        {/* ── WHAT'S NEW SECTION ── */}
        {updates.length > 0 && (
          <section
            id="whats-new"
            className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:py-20"
            style={{ borderTop: `1px solid ${theme.colors.border.subtle}` }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4 space-y-2">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  Release History
                </h2>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: theme.colors.text.secondary }}
                >
                  Recent updates, songbook additions, and stability
                  improvements.
                </p>
              </div>

              <div className="lg:col-span-8 space-y-4">
                {[latestRelease, ...previousReleases]
                  .filter(Boolean)
                  .slice(0, 4)
                  .map((rel) => (
                    <div
                      key={rel!.id}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                      style={{
                        backgroundColor: theme.colors.background.secondary,
                        border: `1px solid ${theme.colors.border.subtle}`,
                        borderRadius: theme.radii.inner,
                      }}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span className="text-sm font-semibold tabular-nums">
                            v{rel!.version}
                          </span>
                          <span
                            className="text-xs tabular-nums"
                            style={{ color: theme.colors.text.muted }}
                          >
                            {new Date(rel!.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: theme.colors.text.secondary }}
                        >
                          {rel!.releaseNotes}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}

        {/* ── ANNOUNCEMENTS SECTION ── */}
        {announcements.length > 0 && (
          <section
            className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:py-20"
            style={{ borderTop: `1px solid ${theme.colors.border.subtle}` }}
          >
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-8">
              Announcements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {announcements.map((item) => {
                const Icon =
                  item.type === 'warning'
                    ? AlertTriangle
                    : item.type === 'feature'
                      ? Sparkles
                      : Info;
                return (
                  <div
                    key={item.id}
                    className="p-5 space-y-2"
                    style={{
                      backgroundColor: theme.colors.background.secondary,
                      border: `1px solid ${theme.colors.border.subtle}`,
                      borderRadius: theme.radii.outer,
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className="h-4 w-4 shrink-0"
                        style={{ color: theme.colors.accent.primary }}
                      />
                      <h3 className="text-base font-semibold">{item.title}</h3>
                    </div>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: theme.colors.text.secondary }}
                    >
                      {item.message}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ── ABOUT & FAQ SECTION ── */}
        <section
          id="about"
          className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:py-24"
          style={{ borderTop: `1px solid ${theme.colors.border.subtle}` }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Frequently Asked Questions
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: theme.colors.text.secondary }}
              >
                Everything you need to know about installing Selah Kignit,
                offline sync, and Kignit chord transposition.
              </p>
            </div>
            <div className="lg:col-span-7">
              <FaqAccordion />
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer
        className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
        style={{
          borderTop: `1px solid ${theme.colors.border.subtle}`,
          color: theme.colors.text.muted,
        }}
      >
        <span>© {new Date().getFullYear()} Selah Kignit. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="#features" className="hover:underline">
            Features
          </a>
          <a href="#download" className="hover:underline">
            Download
          </a>
          <a href="#about" className="hover:underline">
            FAQ
          </a>
        </div>
      </footer>
    </div>
  );
}
