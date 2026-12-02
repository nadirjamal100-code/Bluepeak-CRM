import { useId, useState } from 'react'
import { Plus } from './Icons'

export default function Accordion({ items }) {
  const base = useId()
  const [openItems, setOpenItems] = useState(() => new Set())
  const toggle = (i) => {
    setOpenItems((current) => {
      const next = new Set(current)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = openItems.has(i)
        const buttonId = `${base}-btn-${i}`
        const panelId = `${base}-panel-${i}`
        const handleItemClick = (event) => {
          if (event.target.closest('button, .accordion__panel')) return
          toggle(i)
        }
        return (
          <div
            className={`accordion__item${isOpen ? ' is-open' : ''}`}
            key={`${base}-${i}`}
            onClick={handleItemClick}
          >
            <h3 className="accordion__heading">
              <button
                type="button"
                id={buttonId}
                className="accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
              >
                <span>{item.q}</span>
                <Plus size={20} className="accordion__icon" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="accordion__panel" hidden={!isOpen}>
              <p>{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
