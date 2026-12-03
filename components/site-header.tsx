import Link from 'next/link'

const navigation = [
    { label: 'Projects', href: '/#projects' },
    { label: 'Docs', href: '/docs' },
    { label: 'Blog', href: '/blog' }
]

export function SiteHeader({ overlay = false, current }: { overlay?: boolean; current?: '/docs' | '/blog' }) {
    return (
        <header
            className={overlay ? 'absolute inset-x-0 top-0 z-10' : 'relative'}
            style={{ viewTransitionName: 'site-header' }}
        >
            {overlay && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-full bg-linear-to-b from-background/65 to-transparent backdrop-blur-md [mask-image:linear-gradient(black_45%,transparent)]"
                />
            )}
            <div className="relative grid min-h-24 grid-cols-[auto_1fr] items-center gap-x-5 px-[clamp(16px,2.5vw,48px)] font-[family-name:var(--font-inter)] min-[541px]:min-h-18 min-[541px]:grid-cols-[auto_1fr_auto] min-[541px]:gap-x-8">
                <Link
                    className="col-start-1 row-start-1 inline-flex min-h-11 items-center justify-self-start text-[27px] leading-none font-[750] tracking-[-0.055em] hover:text-primary"
                    href="/"
                    aria-label="MikArt home"
                    transitionTypes={['nav-back']}
                >
                    mikart
                </Link>
                <nav
                    className="col-span-2 row-start-2 -ml-2 flex items-center gap-1 self-start text-sm font-medium min-[541px]:col-span-1 min-[541px]:col-start-2 min-[541px]:row-start-1 min-[541px]:self-center"
                    aria-label="Main navigation"
                >
                    {navigation.map(({ href, label }) => (
                        <Link
                            key={href}
                            className="inline-flex min-h-11 items-center px-2 text-muted-foreground hover:text-primary aria-[current]:text-primary"
                            href={overlay && href === '/#projects' ? '#projects' : href}
                            aria-current={current !== undefined && current === href ? 'page' : undefined}
                        >
                            {label}
                        </Link>
                    ))}
                </nav>
                <Link
                    className="col-start-2 row-start-1 inline-flex min-h-11 items-center justify-self-end text-sm font-medium text-muted-foreground hover:text-primary min-[541px]:col-start-3"
                    href="/flow/discord"
                >
                    Discord
                </Link>
            </div>
        </header>
    )
}
