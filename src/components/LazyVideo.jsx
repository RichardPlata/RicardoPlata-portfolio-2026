import { useEffect, useRef, useState } from 'react'
import useLightMedia from '../hooks/useLightMedia.js'

// Muted, looping video that only loads near the viewport.
// On small screens, with reduced motion or Save-Data, it never autoplays: it shows the
// poster with native controls and downloads nothing until the visitor presses play.
export default function LazyVideo({ src, poster, className = '', ariaLabel, rootMargin = '420px', autoPlay = true }) {
  const videoRef = useRef(null)
  const [active, setActive] = useState(false)
  const light = useLightMedia()
  const shouldAutoPlay = autoPlay && !light

  useEffect(() => {
    const node = videoRef.current
    if (!node || !('IntersectionObserver' in window)) {
      setActive(true)
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true)
        if (node.readyState >= 2 && shouldAutoPlay) node.play().catch(() => {})
      } else if (node.readyState >= 2) {
        node.pause()
      }
    }, { rootMargin, threshold: 0.01 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [shouldAutoPlay, rootMargin])

  useEffect(() => {
    if (!active || !videoRef.current || !shouldAutoPlay) return undefined
    const node = videoRef.current
    const play = () => node.play().catch(() => {})
    node.addEventListener('loadeddata', play, { once: true })
    play()
    return () => node.removeEventListener('loadeddata', play)
  }, [active, shouldAutoPlay])

  return (
    <video
      ref={videoRef}
      className={className}
      src={active ? src : undefined}
      poster={poster}
      autoPlay={shouldAutoPlay}
      controls={!shouldAutoPlay}
      muted
      loop
      playsInline
      preload={active && shouldAutoPlay ? 'metadata' : 'none'}
      aria-label={ariaLabel}
    />
  )
}
