import { motion } from 'framer-motion';
import {
  X,
  Send,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function WishComposerModal() {
  const {
    wishComposer,
    setWishComposer,
    handleSendAiWish,
  } = usePortal();

  return (
    <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <form onSubmit={handleSendAiWish} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 shadow-2xl text-xs">
              <div className="flex justify-between items-center border-b pb-2">
                <h3 className="font-bold text-sm text-pink-700">AI {wishComposer.event.type} Wish — {wishComposer.event.name}</h3>
                <button type="button" onClick={() => setWishComposer(null)}><X className="w-4 h-4" /></button>
              </div>
              <textarea rows={4} value={wishComposer.message} onChange={(e) => setWishComposer({ ...wishComposer, message: e.target.value })} className="w-full p-2.5 border rounded-xl leading-relaxed" />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setWishComposer(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-pink-600 text-white rounded-xl font-bold flex items-center gap-1">
                  <Send className="w-3.5 h-3.5" /> Send Wish & SMS
                </button>
              </div>
            </form>
          </motion.div>
    </>
  );
}
