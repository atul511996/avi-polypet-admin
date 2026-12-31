import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <img
        src="/images/logo.png"
        alt="AVI Polypet Private Limited logo"
        className="h-12 w-12 rounded-full object-cover shadow-sm"
      />
      <span className="leading-tight">
        <span className={`block text-base font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
          AVI Polypet
        </span>
        <span className={`block text-[11px] font-medium ${light ? 'text-white/70' : 'text-slate-500'}`}>
          Private Limited
        </span>
      </span>
    </Link>
  )
}
