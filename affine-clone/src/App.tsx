import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { AIPanel } from './components/layout/AIPanel';
import { useAtom } from 'jotai';
import { currentModeAtom } from './store';

import { PageEditor } from './components/editor/PageEditor';
import { EdgelessEditor } from './components/editor/EdgelessEditor';

function App() {
  const [currentMode] = useAtom(currentModeAtom);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background font-sans text-text-primary">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 h-full min-w-0 bg-white relative">
        {/* Top Navigation Bar */}
        <TopBar />

        {/* Editor Area */}
        <div className="flex-1 overflow-hidden flex relative">
          {currentMode === 'page' ? <PageEditor /> : <EdgelessEditor />}

          {/* AI Panel Slide-in */}
          <AIPanel />
        </div>
      </div>
    </div>
  );
}

export default App;
