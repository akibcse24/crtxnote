import { useAtom } from 'jotai';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Sparkles,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  Pin
} from 'lucide-react';
import { isAIPanelOpenAtom } from '../../store';

export const AIPanel = () => {
  const [isOpen, setIsOpen] = useAtom(isAIPanelOpenAtom);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="w-[400px] h-full bg-white border-l border-border-light shadow-xl absolute right-0 top-0 z-50 flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border-light bg-background-alt shrink-0">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <Sparkles size={20} />
              </div>
              <span className="font-semibold text-text-primary text-lg">AI Assistant</span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                className="p-2 text-text-secondary hover:bg-black/5 hover:text-text-primary rounded-lg transition-colors"
                title="Pin Chat"
              >
                <Pin size={18} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-text-secondary hover:bg-black/5 hover:text-text-primary rounded-lg transition-colors"
                title="Close"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Chat Content Placeholder */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white flex flex-col">
            <div className="text-center text-text-secondary text-sm my-4">
              Today
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Sparkles size={16} />
              </div>
              <div className="bg-background-alt text-text-primary p-4 rounded-2xl rounded-tl-none shadow-sm text-sm leading-relaxed max-w-[85%]">
                Hello! I'm your AFFiNE AI assistant. I can help you summarize documents, generate mind maps, translate text, or add illustrations. How can I help you today?
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button className="flex items-center space-x-2 p-3 bg-white border border-border-light hover:border-primary/50 hover:bg-primary/5 rounded-xl text-sm text-text-primary transition-all shadow-sm">
                <FileText size={16} className="text-primary" />
                <span>Summarize</span>
              </button>
              <button className="flex items-center space-x-2 p-3 bg-white border border-border-light hover:border-primary/50 hover:bg-primary/5 rounded-xl text-sm text-text-primary transition-all shadow-sm">
                <MessageSquare size={16} className="text-secondary" />
                <span>Translate</span>
              </button>
              <button className="flex items-center space-x-2 p-3 bg-white border border-border-light hover:border-primary/50 hover:bg-primary/5 rounded-xl text-sm text-text-primary transition-all shadow-sm">
                <ImageIcon size={16} className="text-success" />
                <span>Generate Image</span>
              </button>
              <button className="flex items-center space-x-2 p-3 bg-white border border-border-light hover:border-primary/50 hover:bg-primary/5 rounded-xl text-sm text-text-primary transition-all shadow-sm">
                <Sparkles size={16} className="text-warning" />
                <span>Auto-Layout</span>
              </button>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-border-light bg-white shrink-0">
            <div className="relative">
              <textarea
                placeholder="Ask AI or type a prompt..."
                className="w-full bg-background-alt border border-border-light rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none min-h-[60px] max-h-[150px]"
                rows={1}
              />
              <button className="absolute right-2 bottom-2 p-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors shadow-sm disabled:opacity-50">
                <Send size={16} />
              </button>
            </div>
            <div className="text-center mt-3 text-xs text-text-muted flex justify-between px-2">
              <span>AI can make mistakes. Verify important information.</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
