import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Box, Code2, Shield, Sparkles } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { CopyAddress } from '@/components/home/copy-address'
import './home.css'

const minecraftVersion = '26.3'
const siteDescription = `Minecraft plugins, developer tools, and the MikArt Minecraft server. Season 2 is in beta on Minecraft ${minecraftVersion}.`

export const metadata: Metadata = {
    title: { absolute: 'MikArt Europe' },
    description: siteDescription,
    openGraph: {
        title: 'MikArt Europe',
        description: siteDescription,
        url: 'https://www.mikart.eu',
        images: [{ url: '/assets/server/season-2-hall.png', width: 3258, height: 1358 }],
        type: 'website'
    },
    twitter: {
        card: 'summary_large_image',
        description: siteDescription,
        title: 'MikArt Europe',
        images: ['/assets/server/season-2-hall.png']
    }
}

const projects = [
    {
        name: 'AnimVanish',
        type: 'Minecraft plugin',
        description: 'Custom vanish animations for Minecraft servers.',
        href: '/docs/animvanish',
        icon: Sparkles
    },
    {
        name: 'GroupSecurity',
        type: 'Minecraft plugin',
        description: 'Security and monitoring for Minecraft servers.',
        href: '/docs/gs',
        icon: Shield
    },
    {
        name: 'Panoptic',
        type: 'Minecraft plugin',
        description: 'Configurable events for Minecraft servers.',
        href: '/docs/panoptic',
        icon: Box
    },
    {
        name: 'Tava',
        type: 'Java library',
        description: 'A modular database toolkit for Java.',
        href: '/docs/tava',
        icon: Code2
    }
]

function Wordmark() {
    return <span className="wordmark">mikart</span>
}

export default function Home() {
    return (
        <div className="home" id="top">
            <a className="skip-link" href="#main">
                Skip to content
            </a>
            <SiteHeader overlay />

            <main id="main" className="home-frame">
                <section className="hero" aria-labelledby="hero-title">
                    <div className="hero-copy">
                        <h1 id="hero-title">MikArt</h1>
                        <p className="hero-description">Minecraft plugins, developer tools, and a server of our own.</p>
                    </div>
                    <section className="grid gap-5" aria-labelledby="server-feature-title">
                        <div className="grid gap-3">
                            <p className="text-sm font-medium text-(--highlight)">
                                Minecraft {minecraftVersion} · Beta
                            </p>
                            <h2 id="server-feature-title">Season 2</h2>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                            <CopyAddress />
                            <a className="text-link" href="#join">
                                How to join
                            </a>
                        </div>
                    </section>
                </section>

                <section id="first-look" className="first-look section-space" aria-labelledby="first-look-title">
                    <h2 id="first-look-title">Inside Season 2</h2>
                    <figure className="trailer-frame">
                        <Image
                            src="/assets/server/season-2-hall.png"
                            alt="Lantern-lit stone corridors and hanging vines in MikArt’s Season 2 world"
                            width={3258}
                            height={1358}
                            sizes="calc(100vw - 2 * clamp(16px, 2.5vw, 48px))"
                        />
                        <figcaption className="trailer-caption">Season 2 trailer coming soon</figcaption>
                    </figure>
                </section>

                <section className="world-section section-space" aria-labelledby="world-title">
                    <figure className="world-image">
                        <Image
                            src="/assets/server/season-2-ruins.png"
                            alt="Moss-covered stone ruins and warm lantern light in Season 2"
                            width={947}
                            height={637}
                            sizes="(max-width: 760px) 95vw, (max-width: 2100px) 48vw, 1000px"
                        />
                    </figure>
                    <div className="world-copy">
                        <h2 id="world-title">Beta updates</h2>
                        <p>Follow development and share feedback on Discord.</p>
                        <Link className="text-link" href="/flow/discord">
                            Join our Discord
                        </Link>
                    </div>
                </section>

                <section id="join" className="join-section section-space" aria-labelledby="join-title">
                    <h2 id="join-title">Join the server</h2>
                    <div className="join-instructions">
                        <p>
                            Open Minecraft <strong>{minecraftVersion}</strong>, select <strong>Multiplayer</strong>,
                            then <strong>Add Server</strong>.
                        </p>
                        <CopyAddress />
                    </div>
                </section>

                <section id="projects" className="projects-section section-space" aria-labelledby="projects-title">
                    <div className="projects-heading">
                        <h2 id="projects-title">Our projects</h2>
                        <a className="text-link" href="https://github.com/ArikSquad" target="_blank" rel="noreferrer">
                            More on GitHub
                        </a>
                    </div>
                    <ul className="project-list grid grid-cols-1 gap-3 min-[761px]:grid-cols-2 min-[1600px]:grid-cols-4">
                        {projects.map(({ name, type, description, href, icon: Icon }) => (
                            <li key={name}>
                                <Link className="project-card" href={href}>
                                    <Icon className="project-icon" size={22} strokeWidth={1.75} aria-hidden="true" />
                                    <div>
                                        <h3>{name}</h3>
                                        <span className="project-type">{type}</span>
                                        <p>{description}</p>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>

            <footer className="home-footer">
                <div className="footer-inner">
                    <div className="footer-top">
                        <div className="footer-brand">
                            <Link href="/" aria-label="MikArt home">
                                <Wordmark />
                            </Link>
                            <p>© MikArt Europe · Finland</p>
                        </div>
                        <nav aria-label="Project links">
                            <h2>Projects</h2>
                            {projects.map(({ name, href }) => (
                                <Link key={name} href={href}>
                                    {name}
                                </Link>
                            ))}
                        </nav>
                        <nav aria-label="Minecraft server links">
                            <h2>Minecraft</h2>
                            <a href="#join">Join the server</a>
                            <Link href="/docs/minecraft">Server guide</Link>
                            <Link href="/docs/minecraft/rules">Rules</Link>
                        </nav>
                        <nav aria-label="MikArt links">
                            <h2>MikArt</h2>
                            <Link href="/blog">Blog</Link>
                            <Link href="/docs">Documentation</Link>
                            <Link href="/flow/discord">Discord</Link>
                            <a href="https://github.com/ArikSquad">GitHub</a>
                        </nav>
                    </div>
                    <div className="footer-bottom">
                        <span>Not affiliated with Mojang or Microsoft.</span>
                        <div>
                            <Link href="/privacy-policy">Privacy</Link>
                            <Link href="/terms-of-service">Terms</Link>
                            <a href="#top">Back to top ↑</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
