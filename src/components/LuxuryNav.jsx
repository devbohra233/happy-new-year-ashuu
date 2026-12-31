import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'wishes', label: 'Wishes' },
  { id: 'heartfelt-wishes', label: 'A Letter For You' },
  { id: 'pick-surprise', label: 'Little Surprises' },
  { id: 'wow-surprise', label: 'Final Celebration' },
]

export default function LuxuryNav() {
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
    )

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="luxury-nav" aria-label="Primary navigation">
      {NAV_ITEMS.map((item) => {
        const isActive = activeId === item.id
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`luxury-nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setActiveId(item.id)}
          >
            {item.label}
          </a>
        )
      })}
    </nav>
  )
}
