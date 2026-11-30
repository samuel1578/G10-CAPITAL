// Small line icons that animate when their row is hovered or focused. Decorative only.
const shapes = {
  email: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path className="contact-icon__flap" d="m3.5 7.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  phone: (
    <g className="contact-icon__phone">
      <path d="M7.2 3.5 9.6 8 7.8 10c1.1 2.6 3.4 4.9 6.2 6.2l2-1.8 4.5 2.4c-.2 2.2-1.6 3.7-3.8 3.7C9.6 20.5 3.5 14.4 3.5 7.3c0-2.2 1.5-3.6 3.7-3.8Z" />
    </g>
  ),
  whatsapp: (
    <>
      <path d="M4 20.5 5.2 16A8.5 8.5 0 1 1 8.4 19L4 20.5Z" />
      <path className="contact-icon__dots" d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
    </>
  ),
  office: (
    <g className="contact-icon__pin">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </g>
  ),
}

export function ContactIcon({ name }: { name: keyof typeof shapes }) {
  return <svg className="contact-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">{shapes[name]}</svg>
}

export function SuccessMark() {
  return (
    <svg className="success-mark" viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false">
      {['#E81C35', '#F8BA19', '#008071', '#1172B9', '#8A47A9'].map((color, index) => (
        <g key={color} transform={`rotate(${index * 72} 60 60)`}>
          <circle className="success-mark__dot" cx="60" cy="10" r="6" fill={color} />
        </g>
      ))}
      <circle className="success-mark__disc" cx="60" cy="60" r="34" />
      <path className="success-mark__check" d="m45 61 10 10 21-22" pathLength={100} />
    </svg>
  )
}
