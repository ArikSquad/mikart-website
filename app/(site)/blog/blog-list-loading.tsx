export function BlogListLoading() {
    return (
        <div className="blog-list" aria-busy="true" aria-label="Loading articles">
            {[0, 1, 2].map((index) => (
                <div key={index} className="blog-skeleton space-y-3 motion-safe:animate-pulse" aria-hidden="true">
                    <div className="h-3 w-24 rounded bg-(--accent)" />
                    <div className="h-6 w-2/3 max-w-xs rounded bg-(--accent)" />
                    <div className="h-4 w-4/5 max-w-lg rounded bg-(--muted)" />
                </div>
            ))}
        </div>
    )
}
