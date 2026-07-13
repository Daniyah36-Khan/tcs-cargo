import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { Card } from '../../components/Card'
import Button from '../../components/Button'
import { isValidEmail, isValidPhone, isRequired } from '../../utils/validators'

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' })
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)

  async function handleProfileSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!isRequired(form.name)) errs.name = 'Name is required'
    if (!isValidEmail(form.email)) errs.email = 'Enter a valid email'
    if (!isValidPhone(form.phone)) errs.phone = 'Enter a valid phone number'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setSavingProfile(true)
    try {
      await updateProfile(form)
      toast.success('Profile updated')
    } catch (err) {
      toast.error(err.message || 'Update failed')
    } finally {
      setSavingProfile(false)
    }
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault()
    if (!passwords.current || !passwords.next) {
      toast.error('Fill in all password fields')
      return
    }
    if (passwords.next !== passwords.confirm) {
      toast.error('New passwords do not match')
      return
    }
    setSavingPassword(true)
    // UI-only: no real auth backend to verify/change against.
    await new Promise((r) => setTimeout(r, 600))
    toast.success('Password changed')
    setPasswords({ current: '', next: '', confirm: '' })
    setSavingPassword(false)
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Profile & Settings</h2>
        <p className="text-sm text-navy-500 dark:text-navy-300">Manage your account and preferences</p>
      </div>

      <Card className="p-6">
        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-navy-800 text-xl font-semibold text-white dark:bg-amber-500 dark:text-navy-950">
            {form.name?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="font-medium text-navy-900 dark:text-white">{form.name}</p>
            <p className="text-sm text-navy-400">{form.email}</p>
          </div>
        </div>

        <form onSubmit={handleProfileSubmit} noValidate className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-navy-600 dark:text-navy-300">Full name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 dark:bg-navy-800 dark:text-white ${errors.name ? 'border-rose-400' : 'border-slate-300 dark:border-navy-700'}`}
            />
            {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-navy-600 dark:text-navy-300">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 dark:bg-navy-800 dark:text-white ${errors.email ? 'border-rose-400' : 'border-slate-300 dark:border-navy-700'}`}
            />
            {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-navy-600 dark:text-navy-300">Phone</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 dark:bg-navy-800 dark:text-white ${errors.phone ? 'border-rose-400' : 'border-slate-300 dark:border-navy-700'}`}
            />
            {errors.phone && <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>}
          </div>
          <div className="flex justify-end">
            <Button type="submit" loading={savingProfile}>Save changes</Button>
          </div>
        </form>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4 font-display text-base font-semibold text-navy-900 dark:text-white">Change password</h3>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-navy-600 dark:text-navy-300">Current password</label>
            <input
              type="password"
              value={passwords.current}
              onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-navy-600 dark:text-navy-300">New password</label>
              <input
                type="password"
                value={passwords.next}
                onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-navy-600 dark:text-navy-300">Confirm new password</label>
              <input
                type="password"
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <Button type="submit" loading={savingPassword}>Change password</Button>
          </div>
        </form>
      </Card>

      <Card className="flex items-center justify-between p-6">
        <div>
          <h3 className="font-display text-base font-semibold text-navy-900 dark:text-white">Dark mode</h3>
          <p className="text-sm text-navy-500 dark:text-navy-300">Switch between light and dark themes</p>
        </div>
        <button
          onClick={toggleTheme}
          role="switch"
          aria-checked={isDark}
          className={`relative h-7 w-12 rounded-full transition-colors ${isDark ? 'bg-amber-500' : 'bg-slate-300'}`}
        >
          <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${isDark ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
      </Card>
    </div>
  )
}
