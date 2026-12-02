import { Plus } from './Icons'

export default function Accordion({ items }) {
  return (
    <div className="accordion">
      {items.map((item, i) => (
        <details className="accordion__item" key={`${item.q}-${i}`}>
          <summary className="accordion__trigger">
            <span>{item.q}</span>
            <Plus size={20} className="accordion__icon" />
          </summary>
          <div className="accordion__panel">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  )
}
