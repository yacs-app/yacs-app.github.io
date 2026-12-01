import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BellRing,
  Container,
  FileUp,
  Link as LinkIcon,
  MonitorSmartphone,
  Radar,
  Send,
  ServerCog,
  UserRoundPlus,
  Users,
  Video,
  Waypoints,
} from "lucide-react";
import { site } from "@/lib/site";

const features: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: UserRoundPlus,
    title: "No sign-up wall",
    body: "Open the app and you're in as a guest with a generated name. Sign in with Google later to keep your account.",
  },
  {
    icon: LinkIcon,
    title: "Connect by link or QR",
    body: "Start a conversation by sharing a link or scanning a code. No phone numbers, no address book uploads.",
  },
  {
    icon: Waypoints,
    title: "Messages stay on your devices",
    body: "Direct messages aren't stored on the server. They go peer to peer over WebRTC, and are held only until an offline recipient receives them.",
  },
  {
    icon: Video,
    title: "Voice & video calls",
    body: "One-tap WebRTC calls with ringing, missed-call history and optional TURN relay for strict networks.",
  },
  {
    icon: FileUp,
    title: "Resumable file transfer",
    body: "Send files device to device in 16 kB chunks. Dropped connections resume from the next missing chunk.",
  },
  {
    icon: Radar,
    title: "Nearby discovery",
    body: "Opt in to be found by people close by, filtered by labels. Discovery switches itself off after two weeks.",
  },
  {
    icon: Users,
    title: "Groups",
    body: "Create group conversations, add or remove members and see who's typing and who's read what.",
  },
  {
    icon: MonitorSmartphone,
    title: "Every device",
    body: "Installable PWA with offline outbox, share target and app badge. Link a new device with a one-time QR code.",
  },
  {
    icon: BellRing,
    title: "Push notifications",
    body: "Standard Web Push plus the declarative format Safari 18.4+ shows even when the service worker is asleep.",
  },
];

const steps = [
  { title: "Open", body: "A guest account and device session are created on first visit — nothing to fill in." },
  { title: "Share", body: "Send your conversation link or show the QR code. Whoever opens it is connected to you." },
  {
    title: "Talk",
    body: "Chat, call and send files. Direct messages live on your devices; the server only relays what can't go peer to peer.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-144 max-w-4xl rounded-full bg-brand-400/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 text-center sm:px-6 sm:pt-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
            <ServerCog className="h-3.5 w-3.5 text-brand-600" aria-hidden />
            Open source · Apache 2.0 · one Docker image
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Chat with anyone,
            <br />
            <span className="text-brand-600 dark:text-brand-300">without trading numbers.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
            {site.longName} is a messaging PWA you run yourself. Share a link, start talking, call and send files — peer to
            peer whenever possible.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/docs/quick-start/"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
            >
              Get started <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/docs/self-hosting/"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold hover:border-brand-400"
            >
              <Container className="h-4 w-4" aria-hidden /> Self-host with Docker
            </Link>
          </div>

          <ChatPreview />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-line bg-surface py-20 scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything a chat app needs</h2>
          <p className="mt-3 max-w-2xl text-muted">And nothing that asks for your contacts.</p>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-(--border) sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-surface p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/60 dark:text-brand-200">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-surface p-6">
                <span className="text-sm font-semibold text-brand-600 dark:text-brand-300">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Self-host */}
      <section className="border-t border-line bg-surface py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="min-w-0">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Your server, your data</h2>
            <p className="mt-4 text-muted">
              YACS is open source under the Apache License 2.0 — free to run, modify and redistribute, including
              commercially.
            </p>
            <p className="mt-4 text-muted">
              YACS ships as a single container that serves the web app, the API, Socket.IO and the PeerJS signalling
              server on one port. Bring MongoDB and Redis, set an <code className="font-mono text-fg">APP_KEY</code>,
              and you're running.
            </p>
            <Link
              href="/docs/self-hosting/"
              className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-300"
            >
              Read the self-hosting guide <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <pre className="min-w-0 overflow-x-auto rounded-2xl border border-line bg-[#0d1719] p-5 text-left font-mono text-[13px] leading-relaxed text-[#dbe7e9]">
            <code>
              <span className="text-brand-300"># run against existing MongoDB + Redis</span>
              {"\n"}docker run -d -p 3000:3000 \{"\n"}  -e APP_KEY=&quot;$(openssl rand -base64 48)&quot; \{"\n"}  -e
              DB_URL=mongodb://mongo/yacs \{"\n"}  -e CACHE_URL=redis://redis \{"\n"}  -v yacs-media:/app/public/media \
              {"\n"}  {site.image}:latest
            </code>
          </pre>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">Ready to dig in?</h2>
          <p className="mt-3 text-muted">The docs cover setup, configuration, the HTTP API and the realtime protocol.</p>
          <Link
            href="/docs/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Browse the docs <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-muted sm:flex-row sm:px-6">
          <span>
            © {new Date().getFullYear()} {site.longName} · Released under the{" "}
            <a href={site.licenseUrl} className="underline-offset-2 hover:text-fg hover:underline" target="_blank" rel="noreferrer">
              Apache License 2.0
            </a>
          </span>
          <div className="flex gap-5">
            <Link href="/docs/" className="hover:text-fg">
              Docs
            </Link>
            <a href={site.repo} className="hover:text-fg" target="_blank" rel="noreferrer">
              Source
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function ChatPreview() {
  return (
    <div className="mx-auto mt-16 max-w-md rounded-3xl border border-line bg-surface p-4 text-left shadow-xl shadow-brand-900/5">
      <div className="flex items-center gap-3 border-b border-line pb-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
          RM
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold">Riley Morgan</div>
          <div className="text-xs text-brand-600 dark:text-brand-300">online · peer connected</div>
        </div>
        <Video className="h-5 w-5 text-muted" aria-hidden />
      </div>
      <div className="space-y-2 py-4 text-sm">
        <div className="mx-auto w-fit rounded-full bg-page px-3 py-1 text-xs text-muted">New connection</div>
        <Bubble>hey! scanned your code at the meetup 👋</Bubble>
        <Bubble mine>nice — sending you the slides now</Bubble>
        <div className="ml-auto w-3/4 rounded-2xl rounded-br-md bg-brand-600 p-3 text-white">
          <div className="flex items-center gap-2 text-xs font-medium">
            <FileUp className="h-4 w-4" aria-hidden /> talk-slides.pdf · 4.2 MB
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/25">
            <div className="h-full w-2/3 rounded-full bg-white" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-2xl border border-line px-3 py-2 text-sm text-muted">
        <span className="flex-1">Message</span>
        <Send className="h-4 w-4 text-brand-600" aria-hidden />
      </div>
    </div>
  );
}

function Bubble({ children, mine }: { children: React.ReactNode; mine?: boolean }) {
  return (
    <div
      className={
        mine
          ? "ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-brand-600 px-3 py-2 text-white"
          : "w-fit max-w-[80%] rounded-2xl rounded-bl-md bg-page px-3 py-2"
      }
    >
      {children}
    </div>
  );
}
