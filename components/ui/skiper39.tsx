'use client'

import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface CrowdCanvasProps {
  /** Hoja de sprites: filas x columnas de personas dibujadas en línea */
  src: string
  rows?: number
  cols?: number
  className?: string
  /** Si existe, el canvas se anuncia como imagen. Si no, queda oculto a lectores de pantalla */
  label?: string
}

type Walk = gsap.core.Timeline

type Peep = {
  image: HTMLImageElement
  rect: number[]
  width: number
  height: number
  x: number
  y: number
  anchorY: number
  scaleX: number
  walk: Walk | null
  setScale: (scale: number) => void
  render: (ctx: CanvasRenderingContext2D) => void
}

type WalkProps = { startX: number; startY: number; endX: number }

const CANVAS_STYLE: React.CSSProperties = {
  position: 'absolute',
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  width: '100%',
  height: '100%',
  display: 'block',
}

const CrowdCanvas = ({ src, rows = 15, cols = 7, className, label }: CrowdCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let disposed = false
    let ready = false
    let ticking = false
    let onScreen = true
    let tabVisible = typeof document === 'undefined' ? true : document.visibilityState !== 'hidden'
    let dpr = window.devicePixelRatio || 1
    let scale = 1
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const randomRange = (min: number, max: number) => min + Math.random() * (max - min)
    const randomIndex = (array: unknown[]) => (randomRange(0, array.length) | 0)
    const removeFromArray = <T,>(array: T[], i: number) => array.splice(i, 1)[0]
    const removeItemFromArray = <T,>(array: T[], item: T) => {
      const i = array.indexOf(item)
      if (i >= 0) removeFromArray(array, i)
    }
    const removeRandomFromArray = <T,>(array: T[]) => removeFromArray(array, randomIndex(array))

    const img = document.createElement('img')
    const stage = { width: 0, height: 0 }
    const allPeeps: Peep[] = []
    const availablePeeps: Peep[] = []
    const crowd: Peep[] = []

    const easeIn = gsap.parseEase('power2.in')

    const createPeep = (image: HTMLImageElement, rect: number[]): Peep => {
      const peep: Peep = {
        image,
        rect,
        width: rect[2],
        height: rect[3],
        x: 0,
        y: 0,
        anchorY: 0,
        scaleX: 1,
        walk: null,
        setScale: (s: number) => {
          peep.width = peep.rect[2] * s
          peep.height = peep.rect[3] * s
        },
        render: (c: CanvasRenderingContext2D) => {
          c.save()
          c.translate(peep.x, peep.y)
          c.scale(peep.scaleX, 1)
          c.drawImage(peep.image, peep.rect[0], peep.rect[1], peep.rect[2], peep.rect[3], 0, 0, peep.width, peep.height)
          c.restore()
        },
      }
      return peep
    }

    const resetPeep = (peep: Peep): WalkProps => {
      const direction = Math.random() > 0.5 ? 1 : -1
      // El desplazamiento vertical original (100 a -150) se escala con la gente
      let offsetY = (100 - 250 * easeIn(Math.random())) * scale
      let startY = stage.height - peep.height + offsetY
      // Que nadie quede cortado por arriba
      if (startY < 0) {
        offsetY -= startY
        startY = 0
      }
      let startX: number
      let endX: number
      if (direction === 1) {
        startX = -peep.width
        endX = stage.width
        peep.scaleX = 1
      } else {
        startX = stage.width + peep.width
        endX = 0
        peep.scaleX = -1
      }
      peep.x = startX
      peep.y = startY
      peep.anchorY = startY
      return { startX, startY, endX }
    }

    const normalWalk = (peep: Peep, props: WalkProps): Walk => {
      const { startY, endX } = props
      const xDuration = 10
      const yDuration = 0.25
      const tl = gsap.timeline()
      tl.timeScale(randomRange(0.5, 1.5))
      tl.to(peep, { duration: xDuration, x: endX, ease: 'none' }, 0)
      tl.to(peep, { duration: yDuration, repeat: xDuration / yDuration, yoyo: true, y: startY - 10 * scale }, 0)
      return tl
    }

    const isActive = () => !reduceMotion && onScreen && tabVisible

    const addPeepToCrowd = (): Peep | null => {
      if (!availablePeeps.length) return null
      const peep = removeRandomFromArray(availablePeeps)
      const walk = normalWalk(peep, resetPeep(peep))
      walk.eventCallback('onComplete', () => {
        if (disposed) return
        removePeepFromCrowd(peep)
        addPeepToCrowd()
      })
      if (!isActive()) walk.pause()
      peep.walk = walk
      crowd.push(peep)
      crowd.sort((a, b) => a.anchorY - b.anchorY)
      return peep
    }

    const removePeepFromCrowd = (peep: Peep) => {
      if (peep.walk) peep.walk.kill()
      peep.walk = null
      removeItemFromArray(crowd, peep)
      availablePeeps.push(peep)
    }

    const initCrowd = () => {
      while (availablePeeps.length) {
        const peep = addPeepToCrowd()
        if (peep && peep.walk) peep.walk.progress(Math.random())
      }
    }

    const render = () => {
      if (disposed) return
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      ctx.scale(dpr, dpr)
      crowd.forEach(peep => peep.render(ctx))
      ctx.restore()
    }

    const killAll = () => {
      allPeeps.forEach(peep => {
        if (peep.walk) peep.walk.kill()
        peep.walk = null
      })
      crowd.length = 0
      availablePeeps.length = 0
    }

    const resize = () => {
      if (disposed || !ready) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      dpr = window.devicePixelRatio || 1
      stage.width = w
      stage.height = h
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      killAll()
      // Escala la gente para que quepa en la franja
      const rectHeight = img.naturalHeight / cols
      scale = Math.min(1, (stage.height * 0.85) / rectHeight)
      allPeeps.forEach(peep => peep.setScale(scale))
      availablePeeps.push.apply(availablePeeps, allPeeps)
      initCrowd()
      if (reduceMotion) render()
    }

    const setTicking = (on: boolean) => {
      if (on === ticking) return
      ticking = on
      if (on) {
        gsap.ticker.add(render)
        crowd.forEach(peep => { if (peep.walk) peep.walk.resume() })
      } else {
        gsap.ticker.remove(render)
        crowd.forEach(peep => { if (peep.walk) peep.walk.pause() })
      }
    }

    const sync = () => { if (ready) setTicking(isActive()) }

    const createPeeps = () => {
      const width = img.naturalWidth
      const height = img.naturalHeight
      const total = rows * cols
      const rectWidth = width / rows
      const rectHeight = height / cols
      for (let i = 0; i < total; i++) {
        allPeeps.push(createPeep(img, [(i % rows) * rectWidth, ((i / rows) | 0) * rectHeight, rectWidth, rectHeight]))
      }
    }

    img.onload = () => {
      if (disposed) return
      createPeeps()
      ready = true
      resize()
      sync()
    }
    img.src = src

    // Cambios de tamaño del contenedor
    let ro: ResizeObserver | null = null
    let lastW = 0
    let lastH = 0
    const onSize = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (w === lastW && h === lastH) return
      lastW = w
      lastH = h
      resize()
      sync()
    }
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onSize)
      ro.observe(canvas)
    } else {
      window.addEventListener('resize', onSize)
    }

    // Pausa fuera de pantalla y con la pestaña oculta
    let io: IntersectionObserver | null = null
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(entries => {
        entries.forEach(en => { onScreen = en.isIntersecting })
        sync()
      })
      io.observe(canvas)
    }
    const onVisibility = () => {
      tabVisible = document.visibilityState !== 'hidden'
      sync()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      disposed = true
      img.onload = null
      img.onerror = null
      if (ro) ro.disconnect()
      else window.removeEventListener('resize', onSize)
      if (io) io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      gsap.ticker.remove(render)
      ticking = false
      allPeeps.forEach(peep => {
        if (peep.walk) peep.walk.kill()
        gsap.killTweensOf(peep)
      })
      crowd.length = 0
      availablePeeps.length = 0
      allPeeps.length = 0
    }
  }, [src, rows, cols])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={CANVAS_STYLE}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    />
  )
}

export { CrowdCanvas }
export default CrowdCanvas

/**
 * Skiper 39 Canvas_Landing_004 — React + Canvas
 * Inspired by and adapted from https://codepen.io/zadvorsky/pen/xxwbBQV
 * illustration by https://www.openpeeps.com/
 * We respect the original creators. This is an inspired rebuild with our own taste and does not claim any ownership.
 * License & Usage: Free to use and modify in both personal and commercial projects. Attribution to Skiper UI is required when using the free version.
 * Author: @gurvinder-singh02 · Website: https://gxuri.me · Twitter: https://x.com/Gur__vi
 */
