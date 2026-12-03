'use client'

import Link from 'next/link'
import { useQuery } from 'convex/react'
import type { Doc } from '@/convex/_generated/dataModel'
import { api } from '@/convex/_generated/api'
import { formatDate } from '@/lib/utils'
import { BlogHeader } from './blog-header'
import { BlogListLoading } from './blog-list-loading'
import { normalizePlateContent } from '@/lib/plate-content'

function findImage(value: unknown): string | undefined {
    if (Array.isArray(value)) {
        for (const item of value) {
            const image = findImage(item)
            if (image) return image
        }
    } else if (value && typeof value === 'object') {
        const node = value as Record<string, unknown>
        if (node.type === 'img' && typeof node.url === 'string' && /^(https?:\/\/|\/(?!\/))/.test(node.url))
            return node.url
        return findImage(node.children) ?? findImage(node.content)
    }
}

function PostCard({ post }: { post: Doc<'posts'> }) {
    const image = findImage(normalizePlateContent(post.content))
    const published = new Date(post.createdAt).toISOString()
    return (
        <article>
            <Link href={`/blog/${post.slug}`} className="blog-card" transitionTypes={['nav-forward']}>
                <div className="blog-card-copy">
                    <time dateTime={published}>{formatDate(published)}</time>
                    <h2>{post.title}</h2>
                    {post.description && <p>{post.description}</p>}
                </div>
                {image && (
                    // Content images are hosted by the editor's upload providers.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={image} alt="" loading="lazy" className="blog-card-art" />
                )}
            </Link>
        </article>
    )
}

export default function BlogPage() {
    const posts = useQuery(api.posts.listPublished)
    return (
        <div className="blog-shell">
            <BlogHeader index />
            <main id="main" className="blog-container">
                <h1 className="blog-title">Blog</h1>
                {posts === undefined ? (
                    <BlogListLoading />
                ) : posts.length ? (
                    <ul className="blog-list">
                        {posts.map((post) => (
                            <li key={post._id}>
                                <PostCard post={post} />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="blog-empty">No articles published yet.</p>
                )}
            </main>
            <footer className="blog-footer blog-container">
                <Link href="/">MikArt Europe</Link>
                <div className="flex flex-wrap gap-x-5">
                    <a href="mailto:ariksquad@mikart.eu">Contact</a>
                    <Link href="https://github.com/ArikSquad">GitHub</Link>
                </div>
            </footer>
        </div>
    )
}
