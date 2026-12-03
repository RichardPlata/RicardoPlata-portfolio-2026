import { useEffect, useState } from 'react'

// True on small screens, with reduced motion, or when the browser asks to save data.
// Used to avoid downloading or autoplaying heavy videos where they are not needed.
const query = '(max-width: 809px), (prefers-reduced-motion: reduce)'

export default function useLightMedia() {
  const [light, setLight] = useState(() => typeof window !== 'undefined' && (window.matchMedia(query).matches || Boolean(navigator.connection?.saveData)))
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setLight(media.matches || Boolean(navigator.connection?.saveData))
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return light
}
