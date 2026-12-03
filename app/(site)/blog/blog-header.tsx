import { SiteHeader } from '@/components/site-header'
import './blog.css'

export function BlogHeader({ index = false }: { index?: boolean }) {
    return <SiteHeader current={index ? '/blog' : undefined} />
}
