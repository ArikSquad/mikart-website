import Link from 'next/link'

export function AdminHeader() {
    return (
        <header
            className="sticky top-0 z-50 bg-background/85 backdrop-blur-md"
            style={{ viewTransitionName: 'site-header' }}
        >
            <div className="flex min-h-18 flex-wrap items-center justify-between gap-x-4 px-[clamp(16px,2.5vw,48px)] font-[family-name:var(--font-inter)]">
                <Link
                    href="/admin"
                    className="inline-flex min-h-11 items-center gap-3 hover:text-primary"
                    aria-label="MikArt admin dashboard"
                >
                    <span className="text-[27px] leading-none font-[750] tracking-[-0.055em]">mikart</span>
                    <span className="text-sm text-muted-foreground">Admin</span>
                </Link>
                <nav className="flex items-center gap-4 text-sm text-muted-foreground" aria-label="Admin utilities">
                    <Link href="/blog" className="inline-flex min-h-11 items-center hover:text-primary">
                        View blog
                    </Link>
                    <Link href="/" className="inline-flex min-h-11 items-center hover:text-primary">
                        Back to site
                    </Link>
                </nav>
            </div>
        </header>
    )
}
