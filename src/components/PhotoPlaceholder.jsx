export function PhotoPlaceholder({ description, className = '' }) {
  return (
    <div
      className={`photo-placeholder ${className}`}
      role="img"
      aria-label={`${description} — foto belum tersedia`}
    >
      <span>Foto {description.toLowerCase()} belum tersedia</span>
    </div>
  )
}
