import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Plus, Minus, Trash2, X, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';

export const CartDrawer: React.FC = () => {
  const {
    items,
    totalCount,
    totalAmount,
    isDrawerOpen,
    showAddedToast,
    lastAddedName,
    toggleDrawer,
    closeDrawer,
    addItem,
    decrementItem,
    removeItem,
    clearCart,
    getWhatsAppOrderUrl,
  } = useCart();
  const { navigate } = useRouter();

  return (
    <div className="fixed bottom-[1.8vw] right-[2vw] max-md:bottom-[4vw] max-md:right-[4vw] z-[1100] flex flex-col items-end gap-[0.8vw] max-md:gap-[2.5vw]">
      {/* Expandable Cart Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <motion.aside
            role="dialog"
            aria-label="Your Bawaal Food Cart"
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="w-[23vw] max-md:w-[92vw] max-h-[70vh] bg-white rounded-[1.8vw] max-md:rounded-[5vw] shadow-[0_1.2vw_3.5vw_rgba(27,27,27,0.28)] border-2 border-[#1B1B1B]/10 p-[1.5vw] max-md:p-[5vw] flex flex-col justify-between overflow-hidden origin-bottom-right"
          >
            <div className="flex items-center justify-between pb-[0.8vw] max-md:pb-[3vw] border-b border-black/10">
              <div>
                <p className="text-[0.85vw] max-md:text-[3vw] uppercase tracking-[0.2em] text-[#1B1B1B]/60">
                  YOUR CART ({totalCount})
                </p>
                <h2 className="text-[1.9vw] max-md:text-[6vw] leading-none text-[#F91814] mt-[0.2vw]">
                  {totalCount > 0 ? 'YOUR FEAST IS READY.' : 'CART IS EMPTY'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close Cart"
                className="size-[2.2vw] max-md:size-[8vw] rounded-full bg-[#F5E3CD] hover:bg-[#1B1B1B] hover:text-white grid place-items-center transition-colors cursor-pointer"
              >
                <X className="size-[1.1vw] max-md:size-[4vw]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto my-[1vw] max-md:my-[3.5vw] pr-[0.3vw] space-y-[0.8vw] max-md:space-y-[3vw]">
              {items.length === 0 ? (
                <div className="py-[2.5vw] max-md:py-[8vw] text-center">
                  <p className="text-[1.4vw] max-md:text-[4.5vw] text-[#1B1B1B]/70 mb-[1vw] max-md:mb-[4vw]">
                    No rolls, momos or wok specials added yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      navigate('/menu');
                    }}
                    className="bg-[#F91814] text-[#F5E3CD] rounded-full px-[1.5vw] py-[0.6vw] max-md:px-[5vw] max-md:py-[2.2vw] text-[1.2vw] max-md:text-[4vw] uppercase tracking-wider hover:bg-[#1B1B1B] transition-colors cursor-pointer"
                  >
                    EXPLORE MENU
                  </button>
                </div>
              ) : (
                items.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-[0.8vw] max-md:gap-[3vw] bg-[#F5E3CD]/55 rounded-[1vw] max-md:rounded-[3vw] p-[0.7vw] max-md:p-[2.5vw]"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-[1.25vw] max-md:text-[4.2vw] leading-tight text-[#1B1B1B] truncate">
                        {item.name}
                      </p>
                      <p className="text-[1.05vw] max-md:text-[3.5vw] text-[#F91814]">
                        ₹{item.price * quantity}
                      </p>
                    </div>

                    <div className="flex items-center gap-[0.4vw] max-md:gap-[1.5vw]">
                      <button
                        type="button"
                        onClick={() => decrementItem(item.id)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="size-[1.8vw] max-md:size-[7vw] rounded-full bg-white border border-black/15 hover:bg-[#1B1B1B] hover:text-white grid place-items-center transition-colors cursor-pointer"
                      >
                        <Minus className="size-[0.9vw] max-md:size-[3.2vw]" />
                      </button>
                      <span className="w-[1.4vw] max-md:w-[5vw] text-center text-[1.2vw] max-md:text-[4vw]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => addItem(item)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="size-[1.8vw] max-md:size-[7vw] rounded-full bg-[#FFD750] hover:bg-[#1B1B1B] hover:text-[#FFD750] grid place-items-center transition-colors cursor-pointer"
                      >
                        <Plus className="size-[0.9vw] max-md:size-[3.2vw]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="size-[1.8vw] max-md:size-[7vw] rounded-full bg-white text-[#F91814] hover:bg-[#F91814] hover:text-white grid place-items-center transition-colors cursor-pointer"
                      >
                        <Trash2 className="size-[0.9vw] max-md:size-[3.2vw]" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="pt-[0.8vw] max-md:pt-[3vw] border-t border-black/10 space-y-[0.7vw] max-md:space-y-[2.5vw]">
                <div className="flex items-center justify-between text-[1.5vw] max-md:text-[5vw]">
                  <span className="uppercase tracking-wider text-[#1B1B1B]/75">TOTAL:</span>
                  <span className="text-[#1B1B1B]">₹{totalAmount}</span>
                </div>

                <a
                  href={getWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-[0.6vw] max-md:gap-[2vw] bg-[#FFD750] hover:bg-[#1B1B1B] text-[#1B1B1B] hover:text-[#FFD750] rounded-full py-[0.85vw] max-md:py-[3vw] text-[1.35vw] max-md:text-[4.5vw] uppercase tracking-wider transition-colors duration-300 shadow-sm"
                >
                  <MessageCircle className="size-[1.2vw] max-md:size-[4.5vw]" />
                  <span>ORDER ON WHATSAPP</span>
                </a>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full text-center text-[0.95vw] max-md:text-[3.2vw] uppercase tracking-widest text-[#1B1B1B]/55 hover:text-[#F91814] cursor-pointer"
                >
                  CLEAR CART
                </button>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Bottom Floating Toast + Red Circular Cart Trigger */}
      <div className="flex items-center gap-[0.8vw] max-md:gap-[2.5vw]">
        <AnimatePresence>
          {showAddedToast && (
            <motion.div
              aria-live="polite"
              initial={{ opacity: 0, x: 16, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 12, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className="pointer-events-none bg-[#1B1B1B] text-[#FFD750] rounded-full px-[1.2vw] py-[0.55vw] max-md:px-[4vw] max-md:py-[1.8vw] text-[0.95vw] max-md:text-[3.2vw] uppercase tracking-[0.14em] shadow-lg border-2 border-white"
            >
              ADDED: {lastAddedName}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={toggleDrawer}
          aria-label={`Open shopping cart with ${totalCount} items`}
          className="relative bg-[#F91814] hover:bg-[#1B1B1B] text-white size-[4.2vw] max-md:size-[14vw] rounded-full grid place-items-center shadow-[0_0.6vw_1.8vw_rgba(249,24,20,0.35)] border-2 border-white transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
        >
          <ShoppingCart className="size-[1.8vw] max-md:size-[6vw]" strokeWidth={2.2} />
          <span className="absolute -top-[0.3vw] -right-[0.3vw] max-md:-top-[1vw] max-md:-right-[1vw] bg-[#FFD750] text-[#1B1B1B] size-[1.7vw] max-md:size-[5.5vw] rounded-full grid place-items-center text-[1vw] max-md:text-[3.4vw] leading-none border-2 border-white">
            {totalCount}
          </span>
        </button>
      </div>
    </div>
  );
};
