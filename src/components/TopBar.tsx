import { MapPin, ReceiptText, UtensilsCrossed } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { tableAreas } from '@/data/menu'
import type { ViewName } from '@/types'

interface TopBarProps {
  table: string
  view: ViewName
  onView: (view: ViewName) => void
}

export function TopBar({ table, view, onView }: TopBarProps) {
  const { t } = useTranslation()
  const areaKey = tableAreas[table]
  const tableLabel = areaKey ? `${table} · ${t(areaKey)}` : table

  return (
    <>
      <div className="bg-charcoal-900 px-4 py-2 text-center text-xs font-semibold tracking-wide text-rice-100">
        {t('common.banner')}
      </div>
      <header className="sticky top-0 z-30 border-b border-charcoal-900/5 bg-rice-50/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 lg:px-6">
          <button onClick={() => onView('menu')} className="flex min-w-0 items-center gap-2 text-left" aria-label={t('common.brand_name')}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-chili-500 text-lg font-black text-white shadow-md">{t('common.brand')}</span>
            <span className="min-w-0">
              <strong className="block truncate leading-4 text-charcoal-900">{t('common.brand_name')}</strong>
              <small className="block truncate text-[10px] text-charcoal-500 sm:text-xs">{t('common.subtitle')}</small>
            </span>
          </button>
          <span className="ml-1 flex shrink-0 items-center gap-1 rounded-full bg-rice-200 px-3 py-2 text-xs font-bold text-charcoal-700"><MapPin size={13} className="text-chili-500" />{tableLabel}</span>
          <nav className="ml-auto hidden items-center gap-1 md:flex">
            <Button variant={view === 'menu' ? 'secondary' : 'ghost'} size="sm" onClick={() => onView('menu')}><UtensilsCrossed size={16} />{t('common.nav_menu')}</Button>
            <Button variant={view === 'order' ? 'secondary' : 'ghost'} size="sm" onClick={() => onView('order')}><ReceiptText size={16} />{t('common.nav_order')}</Button>
          </nav>
        </div>
      </header>
    </>
  )
}
