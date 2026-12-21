import { useTranslation } from 'react-i18next'
import { CheckCircle2, Plus, ReceiptText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { money } from '@/lib/utils'
import type { OrderItem } from '@/types'

interface OrderViewProps {
  items: OrderItem[]
  table: string
  onAddMore: () => void
}

export function OrderView({ items, table, onAddMore }: OrderViewProps) {
  const { t } = useTranslation()
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (!items.length) return (
    <main className="mx-auto max-w-2xl px-4 py-16 pb-28 text-center lg:pb-16">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-chili-500 shadow-card"><ReceiptText size={28} /></span>
      <h2 className="mt-5 text-2xl font-extrabold text-charcoal-900">{t('order.empty_title')}</h2>
      <p className="mt-2 text-charcoal-500">{t('order.empty_desc')}</p>
      <Button onClick={onAddMore} className="mt-6"><Plus size={17} />{t('order.start')}</Button>
    </main>
  )

  return (
    <main className="mx-auto max-w-3xl px-4 py-6 pb-28 lg:px-6 lg:py-8 lg:pb-10">
      <section className="relative overflow-hidden rounded-3xl bg-charcoal-900 p-5 text-white shadow-card sm:p-7">
        <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full bg-chili-500/30 blur-3xl" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-xs font-bold text-amber-400"><CheckCircle2 size={15} />{t('order.badge')}</p>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-rice-100">{t('order.table_badge', { table })}</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">{t('order.title')}</h1>
          <p className="mt-2 text-sm text-rice-200">{t('order.order_no', { table })}</p>
        </div>
      </section>

      <section className="mt-5 rounded-3xl bg-white p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-charcoal-900">{t('order.items_title')}</h2>
            <p className="mt-1 text-xs text-charcoal-500">{t('order.submitted_badge')}</p>
          </div>
          <span className="shrink-0 rounded-full bg-chili-50 px-3 py-1 text-xs font-bold text-chili-600">{t('order.item_count', { count: items.length })}</span>
        </div>

        <div className="mt-5 space-y-4">
          {items.map((item) => (
            <div key={item.uid} className="flex gap-3 border-b border-charcoal-900/5 pb-4 last:border-0">
              <img src={item.image} alt={item.name} className="h-16 w-16 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-3">
                  <p className="truncate font-bold text-charcoal-900">{item.name} <span className="font-normal text-charcoal-500">× {item.quantity}</span></p>
                  <strong className="shrink-0 text-charcoal-900">{money(item.price * item.quantity)}</strong>
                </div>
                <p className="mt-1 text-xs text-charcoal-500">{item.spec}</p>
                <p className="mt-1 text-xs text-charcoal-500">{t('order.ordered_by', { name: item.orderedBy })}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-end justify-between gap-3 rounded-2xl bg-rice-100 p-4">
          <div>
            <p className="text-sm text-charcoal-500">{t('order.total')}</p>
            <p className="mt-1 text-2xl font-extrabold text-chili-500">{money(total)}</p>
          </div>
          <ReceiptText size={24} className="text-chili-500/70" />
        </div>

        <p className="mt-4 rounded-2xl border border-dashed border-charcoal-900/10 p-3 text-xs leading-5 text-charcoal-500">{t('order.demo_note')}</p>

        <Button onClick={onAddMore} className="mt-4 w-full"><Plus size={17} />{t('order.add_more')}</Button>
      </section>
    </main>
  )
}
