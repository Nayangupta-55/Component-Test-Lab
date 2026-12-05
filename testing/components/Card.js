export default function Card({ title, description, footer, tone = 'default' }) {
  return (
    <article className={`card card-${tone}`}>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {footer && <footer>{footer}</footer>}
    </article>
  )
}
