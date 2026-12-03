import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'

export function baseOptions(): BaseLayoutProps {
    return {
        nav: {
            title: 'Documentation',
            url: '/docs',
            transparentMode: 'top'
        },
        themeSwitch: { enabled: false }
    }
}
