'use client'

import { useApp } from '@/lib/context'
import { X, Plus, Minus, ShoppingBag, Truck } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart, cartTotal, variant } = useApp()

  const accentBg = variant === 1 ? 'bg-yellow-400' : variant === 2 ? 'bg-stone-800' : 'bg-yellow-400'
  const accentText = variant === 1 ? 'text-zinc-900' : variant === 2 ? 'text-white' : 'text-sky-950'
  const headerBg = variant === 1 ? 'bg-zinc-950' : variant === 2 ? 'bg-stone-100' : 'bg-sky-950'
  const headerText = variant === 1 ? 'text-white' : variant === 2 ? 'text-stone-900' : 'text-white'
  const bodyBg = variant === 1 ? 'bg-zinc-900' : variant === 2 ? 'bg-stone-50' : 'bg-sky-950'
  const itemBg = variant === 1 ? 'bg-zinc-800' : variant === 2 ? 'bg-white border border-stone-200' : 'bg-sky-900'
  const itemText = variant === 1 ? 'text-white' : variant === 2 ? 'text-stone-900' : 'text-white'
  const subText = variant === 1 ? 'text-zinc-400' : variant === 2 ? 'text-stone-500' : 'text-sky-300'
  const btnBg = variant === 1 ? 'bg-zinc-700 hover:bg-zinc-600' : variant === 2 ? 'bg-stone-200 hover:bg-stone-300' : 'bg-sky-800 hover:bg-sky-700'
  const btnText = variant === 1 ? 'text-white' : variant === 2 ? 'text-stone-700' : 'text-white'
  const divider = variant === 1 ? 'border-zinc-800' : variant === 2 ? 'border-stone-200' : 'border-sky-900'

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]"
            onClick={() => setCartOpen(false)}
          />
          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className={`fixed top-0 right-0 h-full w-full max-w-md z-[201] flex flex-col shadow-2xl ${bodyBg}`}
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className={`${headerBg} px-5 py-4 flex items-center justify-between border-b ${divider}`}>
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className={headerText} />
                <span className={`font-bold text-base ${headerText}`}>Your Order</span>
                {cart.length > 0 && (
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${accentBg} ${accentText}`}>
                    {cart.reduce((s, c) => s + c.quantity, 0)} items
                  </span>
                )}
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className={`p-1.5 rounded-full ${btnBg} ${btnText} transition-colors`}
                aria-label="Close cart"
              >
                <X size={16} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 py-16">
                  <ShoppingBag size={48} className={subText} strokeWidth={1} />
                  <p className={`${subText} text-sm text-center`}>
                    Your cart is empty.<br />
                    Add items from the menu below.
                  </p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {cart.map((c) => (
                    <motion.div
                      key={c.item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className={`${itemBg} rounded-xl p-3 flex gap-3`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className={`font-semibold text-sm leading-snug truncate ${itemText}`}>
                          {c.item.namePt}
                        </p>
                        <p className={`text-xs mt-0.5 ${subText} truncate`}>
                          {c.item.name}
                        </p>
                        <p className={`text-xs font-bold mt-1 ${accentBg === 'bg-yellow-400' ? 'text-yellow-400' : accentBg === 'bg-stone-800' ? 'text-stone-700' : 'text-yellow-400'}`}>
                          {c.item.price.toFixed(2)}€
                        </p>
                      </div>
                      <div className="flex flex-col items-end justify-between gap-2">
                        <button
                          onClick={() => removeFromCart(c.item.id)}
                          className={`text-xs ${subText} hover:opacity-80 transition-opacity`}
                          aria-label={`Remove ${c.item.name}`}
                        >
                          <X size={13} />
                        </button>
                        <div className={`flex items-center gap-1 rounded-lg overflow-hidden border ${divider}`}>
                          <button
                            onClick={() => updateQty(c.item.id, c.quantity - 1)}
                            className={`p-1.5 ${btnBg} ${btnText} transition-colors`}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className={`px-2.5 text-sm font-bold ${itemText} min-w-[28px] text-center`}>
                            {c.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(c.item.id, c.quantity + 1)}
                            className={`p-1.5 ${btnBg} ${btnText} transition-colors`}
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className={`border-t ${divider} px-5 py-4 space-y-3`}>
                <div className={`flex items-center gap-2 text-xs ${subText}`}>
                  <Truck size={14} />
                  <span>Pickup at Mercado Municipal, Coimbra</span>
                </div>
                <div className={`flex items-center justify-between font-bold ${itemText}`}>
                  <span>Total</span>
                  <span className="text-lg">{cartTotal.toFixed(2)}€</span>
                </div>
                <a
                  href="https://caferynok-delivery.lovable.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full block text-center py-3 rounded-xl font-bold text-sm ${accentBg} ${accentText} hover:opacity-90 transition-opacity`}
                >
                  Continue to Order
                </a>
                <p className={`text-xs text-center ${subText}`}>
                  Orders confirmed via delivery platform
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
