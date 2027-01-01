import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Boxes, FolderTree, LayoutDashboard, LogOut, Mail, Settings } from 'lucide-react'
import Seo from '../components/Seo'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../context/ToastContext'

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: Boxes },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/enquiries', label: 'Enquiries', icon: Mail },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout() {
  const { admin, logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    toast.push('Logged out')
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-mist">
      <Seo title="Admin | AVI Polypet" description="AVI Polypet admin panel." path="/admin" noIndex />
      <div className="mx-auto flex min-h-screen max-w-[1400px]">
        <aside className="hidden w-64 flex-col bg-navy p-5 text-white md:flex">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="AVI Polypet logo" className="h-11 w-11 rounded-full object-cover" />
            <div>
              <p className="text-lg font-extrabold">AVI Admin</p>
              <p className="mt-1 text-xs text-white/60">{admin?.username}</p>
            </div>
          </div>
          <nav className="mt-8 flex flex-1 flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    isActive ? 'bg-orange text-white' : 'text-white/75 hover:bg-white/10'
                  }`
                }
              >
                <link.icon size={16} />
                {link.label}
              </NavLink>
            ))}
          </nav>
          <button type="button" onClick={handleLogout} className="mt-4 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/80 hover:bg-white/10">
            <LogOut size={16} />
            Logout
          </button>
        </aside>
        <div className="flex-1">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 md:px-8">
            <div>
              <p className="text-sm font-bold text-navy">AVI Polypet Admin</p>
              <p className="text-xs text-slate-500">Manage catalog, enquiries, and website settings</p>
            </div>
            <button type="button" onClick={handleLogout} className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold md:hidden">
              Logout
            </button>
          </header>
          <div className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 md:hidden">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className="whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold text-navy">
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="p-4 md:p-8">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}
