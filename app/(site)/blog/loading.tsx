import { BlogHeader } from './blog-header'
import { BlogListLoading } from './blog-list-loading'

export default function BlogLoading() {
    return (
        <div className="blog-shell">
            <BlogHeader index />
            <main className="blog-container">
                <h1 className="blog-title">Blog</h1>
                <BlogListLoading />
            </main>
        </div>
    )
}
