import { BentoCard } from '@/components/bento-card'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { Gradient } from '@/components/gradient'
import { Link } from '@/components/link'
import { Navbar } from '@/components/navbar'
import { Screenshot } from '@/components/screenshot'
import { Heading, Subheading } from '@/components/text'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  description:
    'Give every team member their own OpenClaw instance — isolated VMs, private subdomains, zero config. Open source.',
}

function Hero() {
  return (
    <div className="relative">
      <Gradient className="absolute inset-2 bottom-0 rounded-4xl ring-1 ring-black/5 ring-inset" />
      <Container className="relative">
        <Navbar />
        <div className="pt-16 pb-24 sm:pt-24 sm:pb-32 md:pt-32 md:pb-48">
          <h1 className="font-display text-6xl/[0.9] font-medium tracking-tight text-balance text-gray-950 sm:text-8xl/[0.8] md:text-9xl/[0.8]">
            Deploy OpenClaw for your entire team.
          </h1>
          <p className="mt-8 max-w-lg text-xl/7 font-medium text-gray-950/75 sm:text-2xl/8">
            Each person gets their own VM, subdomain, and tunnel. No shared
            infra, no config on their end. You click one button.
          </p>
          <div className="mt-12 flex flex-col gap-x-6 gap-y-4 sm:flex-row">
            <Button href="https://github.com/Revve-AI/crawfleet">
              View on GitHub
            </Button>
            <Button variant="secondary" href="/docs">
              Read the Docs
            </Button>
          </div>
          <div className="mt-10 max-w-xl">
            <pre className="overflow-x-auto rounded-xl bg-gray-950 p-4 text-sm/6 text-gray-300">
              <code>
                <span className="select-none text-gray-500">$ </span>git clone
                https://github.com/Revve-AI/crawfleet.git{'\n'}
                <span className="select-none text-gray-500">$ </span>cd
                crawfleet{'\n'}
                <span className="select-none text-gray-500">$ </span>pnpm dev
              </code>
            </pre>
          </div>
        </div>
      </Container>
    </div>
  )
}

function FeatureSection() {
  return (
    <div className="overflow-hidden">
      <Container className="pb-24">
        <Heading as="h2" className="max-w-3xl">
          See your entire fleet at a glance.
        </Heading>
        <Screenshot
          width={1216}
          height={768}
          src="/screenshots/dashboard.png"
          className="mt-16 h-144 sm:h-auto sm:w-304"
        />
      </Container>
    </div>
  )
}

function BentoSection() {
  return (
    <Container>
      <Subheading>Features</Subheading>
      <Heading as="h3" className="mt-2 max-w-3xl">
        Everything you need to run a fleet of OpenClaw instances.
      </Heading>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6 lg:grid-rows-2">
        <BentoCard
          eyebrow="Isolation"
          title="One VM per person"
          description="Not shared containers — actual isolated Debian VMs. Each employee gets a dedicated machine with its own firewall, tunnel, and access policy."
          graphic={
            <div className="h-80 overflow-hidden">
              <img
                src="/screenshots/tenant-detail.png"
                alt="Tenant detail view showing VM status, region, and machine type"
                className="h-full w-full object-cover object-top"
              />
            </div>
          }
          fade={['bottom']}
          className="max-lg:rounded-t-4xl lg:col-span-3 lg:rounded-tl-4xl"
        />
        <BentoCard
          eyebrow="Security"
          title="Zero-trust by default"
          description="Every tenant connects through a Cloudflare Tunnel — outbound only. No public ports, no exposed IPs. Port 18789 never touches the firewall."
          graphic={
            <div className="h-80 overflow-hidden">
              <img
                src="/screenshots/settings.png"
                alt="Settings page showing domain configuration and tunnel status"
                className="h-full w-full object-cover object-top"
              />
            </div>
          }
          fade={['bottom']}
          className="lg:col-span-3 lg:rounded-tr-4xl"
        />
        <BentoCard
          eyebrow="Access"
          title="Per-user access control"
          description="Each tenant gets a unique subdomain with a Cloudflare Access policy scoped to exactly one email. No VPNs, no shared logins."
          graphic={
            <div className="h-80 overflow-hidden">
              <img
                src="/screenshots/dashboard.png"
                alt="Fleet dashboard showing per-user tenants with status"
                className="h-full w-full object-cover object-[center_60%]"
              />
            </div>
          }
          className="lg:col-span-2 lg:rounded-bl-4xl"
        />
        <BentoCard
          eyebrow="API Keys"
          title="Centralized key management"
          description="Set API keys once at the fleet level. Override per tenant when needed. A 3-tier fallback keeps every instance configured."
          graphic={
            <div className="h-80 overflow-hidden">
              <img
                src="/screenshots/settings.png"
                alt="API keys management with global defaults and per-tenant overrides"
                className="h-full w-full object-cover object-[center_55%]"
              />
            </div>
          }
          className="lg:col-span-2"
        />
        <BentoCard
          eyebrow="Operations"
          title="Live ops from the browser"
          description="Web shell, real-time logs, start/stop/restart/deploy — manage every instance from the dashboard. No SSH required."
          graphic={
            <div className="h-80 overflow-hidden">
              <img
                src="/screenshots/terminal.png"
                alt="Web terminal connected to a live OpenClaw instance"
                className="h-full w-full object-cover object-top"
              />
            </div>
          }
          className="max-lg:rounded-b-4xl lg:col-span-2 lg:rounded-br-4xl"
        />
      </div>
    </Container>
  )
}

function DarkBentoSection() {
  return (
    <div className="mx-2 mt-2 rounded-4xl bg-gray-900 py-32">
      <Container>
        <Subheading dark>Architecture</Subheading>
        <Heading as="h3" dark className="mt-2 max-w-3xl">
          Built for production from day one.
        </Heading>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6 lg:grid-rows-1">
          <BentoCard
            dark
            eyebrow="Network"
            title="Zero exposed ports"
            description="All traffic routes through Cloudflare&apos;s edge network. VMs have no public ports — cloudflared creates outbound-only tunnels so nothing is directly reachable from the internet."
            graphic={
              <div className="flex h-80 items-center justify-center p-8">
                <div className="flex flex-col items-center gap-2 text-sm font-mono">
                  <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white/80">
                    Browser
                  </div>
                  <div className="h-4 w-px bg-orange-500/40" />
                  <div className="rounded-lg border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-orange-400">
                    Cloudflare Edge
                  </div>
                  <div className="h-4 w-px bg-orange-500/40" />
                  <div className="rounded-lg border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-orange-400">
                    Tunnel (outbound only)
                  </div>
                  <div className="h-4 w-px bg-green-500/40" />
                  <div className="rounded-lg border border-green-500/20 bg-green-500/10 px-4 py-2 text-green-400">
                    localhost:18789
                  </div>
                </div>
              </div>
            }
            fade={['top']}
            className="max-lg:rounded-t-4xl lg:col-span-3 lg:rounded-tl-4xl lg:rounded-bl-4xl"
          />
          <BentoCard
            dark
            eyebrow="Provisioning"
            title="Fully automated setup"
            description="Fill in a name, pick a region, and hit create. VM creation, OS hardening, OpenClaw install, tunnel setup, DNS, and firewall lockdown — all automated with rollback on failure."
            graphic={
              <div className="h-80 overflow-hidden">
                <img
                  src="/screenshots/provisioning.png"
                  alt="Create Tenant form with cloud provider, region, and machine type selection"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            }
            fade={['top']}
            className="max-lg:rounded-b-4xl lg:col-span-3 lg:rounded-tr-4xl lg:rounded-br-4xl"
          />
        </div>
      </Container>
    </div>
  )
}

function AboutSection() {
  return (
    <Container className="py-32 text-center">
      <Subheading>About</Subheading>
      <p className="mx-auto mt-6 max-w-2xl text-3xl font-medium tracking-tight text-gray-950 sm:text-5xl">
        Built by Revve.ai
      </p>
      <p className="mx-auto mt-6 max-w-2xl text-lg/7 text-gray-600">
        We built Crawfleet because managing OpenClaw across a team shouldn&apos;t
        mean sharing one instance or hand-configuring VMs.{' '}
        <Link
          href="https://revve.ai"
          target="_blank"
          className="font-medium text-gray-950 underline"
        >
          Revve.ai
        </Link>{' '}
        runs OpenClaw internally for every employee — Crawfleet is how we do it.
        It&apos;s open source, MIT licensed, and free to self-host.
      </p>
    </Container>
  )
}

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <main>
        <div className="bg-linear-to-b from-white from-50% to-gray-100 py-32">
          <FeatureSection />
          <BentoSection />
        </div>
        <DarkBentoSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  )
}
