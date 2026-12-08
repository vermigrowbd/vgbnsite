export default function SectionHead({ label, title, children, light = false, center = false }) {
  return (
    <div className={`max-w-2xl mb-12 ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`inline-flex items-center gap-3 text-sm font-semibold mb-4 ${light ? 'text-leaf' : 'text-primary'}`}>
        <span className="w-8 h-px bg-current" />{label}
      </p>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">{title}</h2>
      {children && <p className={`mt-5 text-lg ${light ? 'text-cream/80' : 'text-forest/75'}`}>{children}</p>}
    </div>
  )
}
