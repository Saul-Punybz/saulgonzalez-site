import type { Lang } from '@/lib/sitio/modelos'
import { CONTENIDO } from '@/lib/sitio/contenido'
import CrowdCanvas from '@/components/ui/skiper39'
import styles from './GlosarioBanda.module.css'

const SPRITE = 'https://cdn.21st.dev/assets/localized/abdb8990a7bef8c2f5af3e45f0a3c969c4b0603fba8be92e81347de4ea4e1ed7.png'

/* Franja decorativa con gente dibujada que camina, y su crédito. */
export default function GlosarioBanda({ lang }: { lang: Lang }) {
  const cr = CONTENIDO[lang].glosario.credit
  return (
    <div className={styles.wrap}>
      <div className={styles.band}>
        <CrowdCanvas src={SPRITE} rows={15} cols={7} />
      </div>
      <p className={styles.credit}>
        {cr[0]}
        <a href="https://www.openpeeps.com/" target="_blank" rel="noopener noreferrer">{cr[1]}</a>
        {cr[2]}
        <a href="https://skiper-ui.com/" target="_blank" rel="noopener noreferrer">{cr[3]}</a>
        {cr[4]}
      </p>
    </div>
  )
}
