import { useAtom } from 'jotai';
import {
  Home,
  FileText,
  Tag,
  Star,
  Book,
  Folder,
  Trash,
  Settings,
  Plus,
  Search
} from 'lucide-react';
import { isSidebarOpenAtom, userAtom, documentsAtom, activeDocumentIdAtom } from '../../store';
import { motion } from 'framer-motion';

const SidebarItem = ({ icon: Icon, label, isActive = false, onClick }: any) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center space-x-3 px-3 py-2 rounded-lg cursor-pointer transition-colors duration-200 ${
        isActive
          ? 'bg-primary/10 text-primary font-medium'
          : 'text-text-secondary hover:bg-black/5 hover:text-text-primary'
      }`}
    >
      <Icon size={18} className={isActive ? 'text-primary' : 'text-text-secondary'} />
      <span className="text-sm">{label}</span>
    </div>
  );
};

export const Sidebar = () => {
  const [isOpen] = useAtom(isSidebarOpenAtom);
  const [user] = useAtom(userAtom);
  const [documents] = useAtom(documentsAtom);
  const [activeId, setActiveId] = useAtom(activeDocumentIdAtom);

  return (
    <motion.div
      initial={false}
      animate={{ width: isOpen ? 280 : 0 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="h-screen bg-sidebar flex flex-col border-r border-border-light overflow-hidden shrink-0 relative"
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between min-w-[280px]">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
            A
          </div>
          <span className="font-semibold text-text-primary text-lg">AFFiNE</span>
        </div>
      </div>

      <div className="px-4 pb-4 min-w-[280px]">
        <button className="w-full flex items-center space-x-2 bg-black/5 hover:bg-black/10 text-text-secondary px-3 py-2 rounded-lg transition-colors text-sm">
          <Search size={16} />
          <span>Search</span>
          <span className="ml-auto text-xs text-text-muted border border-border-medium rounded px-1">⌘K</span>
        </button>
      </div>

      <div className="px-4 pb-2 min-w-[280px]">
        <button className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-primary-hover text-white px-3 py-2 rounded-lg transition-colors text-sm font-medium">
          <Plus size={16} />
          <span>New Document</span>
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-2 py-2 min-w-[280px]">
        <div className="space-y-1 mb-6">
          <SidebarItem icon={Home} label="Home" />
          <SidebarItem icon={FileText} label="All Documents" />
        </div>

        <div className="mb-6">
          <div className="px-3 text-xs font-semibold text-text-muted mb-2 uppercase tracking-wider">Workspace</div>
          <div className="space-y-1">
            {documents.map(doc => (
              <SidebarItem
                key={doc.id}
                icon={FileText}
                label={doc.title}
                isActive={activeId === doc.id}
                onClick={() => setActiveId(doc.id)}
              />
            ))}
          </div>
        </div>

        <div className="mb-6">
          <div className="px-3 text-xs font-semibold text-text-muted mb-2 uppercase tracking-wider">Organization</div>
          <div className="space-y-1">
            <SidebarItem icon={Tag} label="Tags" />
            <SidebarItem icon={Star} label="Favorites" />
            <SidebarItem icon={Book} label="Journals" />
            <SidebarItem icon={Folder} label="Collections" />
            <SidebarItem icon={Trash} label="Trash" />
          </div>
        </div>
      </div>

      {/* Footer / User Profile */}
      <div className="p-4 border-t border-border-light min-w-[280px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer hover:bg-black/5 p-2 rounded-lg transition-colors flex-1">
            {user?.avatar && <img src={user.avatar} alt="User" className="w-8 h-8 rounded-full" />}
            <div className="flex flex-col">
              <span className="text-sm font-medium text-text-primary">{user?.name}</span>
              <span className="text-xs text-text-secondary">Free Plan</span>
            </div>
          </div>
          <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-black/5 rounded-lg transition-colors">
            <Settings size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
