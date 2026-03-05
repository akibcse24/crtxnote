import { useState } from 'react';
import {
  MousePointer2,
  Pen,
  Square,
  Spline,
  Type,
  Frame,
  StickyNote,
  Image as ImageIcon,
  Blocks,
  Eraser,
  Hand,
  ZoomIn,
  Sparkles,
  Play
} from 'lucide-react';
import { motion } from 'framer-motion';

const ToolButton = ({ icon: Icon, label, shortcut, isActive, onClick, colorClass = "" }: any) => (
  <button
    onClick={onClick}
    className={`relative group p-2 rounded-lg flex items-center justify-center transition-colors ${
      isActive ? 'bg-primary text-white' : 'text-text-secondary hover:bg-black/5 hover:text-text-primary'
    } ${colorClass}`}
    title={`${label} ${shortcut ? `(${shortcut})` : ''}`}
  >
    <Icon size={20} />
  </button>
);

export const EdgelessToolbar = ({ editor: _editor }: any) => {
  const [activeTool, setActiveTool] = useState('select');

  // Tools configuration
  const tools = [
    { id: 'select', icon: MousePointer2, label: 'Select', shortcut: 'V' },
    { id: 'pen', icon: Pen, label: 'Pen', shortcut: 'P' },
    { id: 'shapes', icon: Square, label: 'Shapes', shortcut: 'S' },
    { id: 'connector', icon: Spline, label: 'Connector', shortcut: 'C' },
    { id: 'text', icon: Type, label: 'Text', shortcut: 'T' },
    { id: 'frame', icon: Frame, label: 'Frame', shortcut: 'F' },
    { id: 'sticky', icon: StickyNote, label: 'Sticky Note', shortcut: 'N' },
    { id: 'image', icon: ImageIcon, label: 'Image', shortcut: 'I' },
    { id: 'block', icon: Blocks, label: 'Insert Block', shortcut: 'B' },
    { id: 'eraser', icon: Eraser, label: 'Eraser', shortcut: 'X' },
  ];

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="bg-white rounded-xl shadow-2xl border border-border-light px-2 py-2 flex items-center space-x-1"
      >
        {/* Core Tools */}
        <div className="flex items-center space-x-1 pr-2 border-r border-border-light">
          {tools.map(tool => (
            <ToolButton
              key={tool.id}
              {...tool}
              isActive={activeTool === tool.id}
              onClick={() => setActiveTool(tool.id)}
            />
          ))}
        </div>

        {/* Navigation & Utilities */}
        <div className="flex items-center space-x-1 pl-2 pr-2 border-r border-border-light">
          <ToolButton
            id="hand" icon={Hand} label="Pan" shortcut="H"
            isActive={activeTool === 'hand'}
            onClick={() => setActiveTool('hand')}
          />
          <ToolButton id="zoom" icon={ZoomIn} label="Zoom" />
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-1 pl-2">
          <ToolButton
            id="ai" icon={Sparkles} label="AI Canvas" shortcut="Space"
            colorClass="text-primary hover:text-primary-hover"
          />
          <ToolButton
            id="present" icon={Play} label="Present"
          />
        </div>
      </motion.div>
    </div>
  );
};
