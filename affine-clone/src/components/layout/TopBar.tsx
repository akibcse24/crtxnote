import { useAtom } from 'jotai';
import {
  Sidebar as SidebarIcon,
  Search,
  Sparkles,
  Share2,
  MoreHorizontal,
  FileText,
  PenTool
} from 'lucide-react';
import {
  isSidebarOpenAtom,
  currentModeAtom,
  activeDocumentAtom,
  isAIPanelOpenAtom
} from '../../store';

export const TopBar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(isSidebarOpenAtom);
  const [currentMode, setCurrentMode] = useAtom(currentModeAtom);
  const [activeDocument] = useAtom(activeDocumentAtom);
  const [isAIPanelOpen, setIsAIPanelOpen] = useAtom(isAIPanelOpenAtom);

  return (
    <div className="h-[60px] bg-white border-b border-border-light flex items-center justify-between px-4 shrink-0 shadow-sm z-10">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 hover:bg-black/5 rounded-lg text-text-secondary transition-colors"
          title="Toggle Sidebar"
        >
          <SidebarIcon size={20} />
        </button>

        <div className="flex items-center space-x-2 text-sm font-medium text-text-primary">
          <span className="text-text-secondary">Workspace</span>
          <span className="text-text-muted">/</span>
          <span>{activeDocument?.title || 'Untitled'}</span>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {/* Mode Toggle */}
        <div className="flex bg-black/5 p-1 rounded-lg">
          <button
            onClick={() => setCurrentMode('page')}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              currentMode === 'page'
                ? 'bg-white shadow-sm text-primary'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <FileText size={16} />
            <span>Page</span>
          </button>
          <button
            onClick={() => setCurrentMode('edgeless')}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              currentMode === 'edgeless'
                ? 'bg-white shadow-sm text-primary'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <PenTool size={16} />
            <span>Edgeless</span>
          </button>
        </div>

        <div className="w-px h-6 bg-border-light mx-2"></div>

        <button className="p-2 text-text-secondary hover:bg-black/5 rounded-lg transition-colors">
          <Search size={20} />
        </button>

        <button
          onClick={() => setIsAIPanelOpen(!isAIPanelOpen)}
          className={`p-2 rounded-lg transition-colors flex items-center justify-center ${
            isAIPanelOpen ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:bg-black/5'
          }`}
          title="AI Assistant (Space)"
        >
          <Sparkles size={20} />
        </button>

        <button className="flex items-center space-x-1 px-3 py-1.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors">
          <Share2 size={16} />
          <span>Share</span>
        </button>

        <button className="p-2 text-text-secondary hover:bg-black/5 rounded-lg transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>
    </div>
  );
};
