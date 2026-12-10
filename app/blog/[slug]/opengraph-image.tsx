import { ImageResponse } from 'next/og'
import { getAllPosts, getPost } from '@/lib/posts'

export const alt = 'Saúl A. González — Blog'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }))
}

export default function OG({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  const title = post?.title ?? 'Saúl A. González'
  const tag = post?.tags?.[0] ?? 'Blog'
  const size1 = title.length > 70 ? 54 : title.length > 45 ? 62 : 72
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', background: '#14284b', color: '#eef0f3', position: 'relative' }}>
        <div style={{ position: 'absolute', right: -140, bottom: -160, width: 460, height: 460, borderRadius: '62% 38% 46% 54% / 55% 41% 59% 45%', background: '#b8470f', display: 'flex' }} />
        <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, color: '#ffb48a', fontFamily: 'sans-serif' }}>{tag}</div>
        <div style={{ display: 'flex', fontSize: size1, fontWeight: 700, lineHeight: 1.08, maxWidth: 940, fontFamily: 'Georgia, serif' }}>{title}</div>
        <div style={{ display: 'flex', fontSize: 28, fontFamily: 'sans-serif', color: '#dbe4f5' }}>Saúl A. González, saulgonzalez.pro</div>
      </div>
    ),
    size,
  )
}
