export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  settings: {
    theme: 'light' | 'dark' | 'system';
    language: string;
    timezone: string;
    notifications: boolean;
  };
  createdAt: number;
  updatedAt: number;
}

export interface Workspace {
  id: string;
  name: string;
  icon: string;
  members: {
    userId: string;
    role: 'owner' | 'editor' | 'commenter' | 'viewer';
    joinedAt: number;
  }[];
  permissions: {
    canEdit: boolean;
    canShare: boolean;
    canDelete: boolean;
  };
  createdAt: number;
  updatedAt: number;
}

export interface DocumentModel {
  id: string;
  title: string;
  icon: string;
  coverImage: string;
  blocks: Block[];
  mode: 'page' | 'edgeless';
  parentId: string | null;
  order: number;
  tags: string[];
  favorites: boolean;
  archived: boolean;
  trashed: boolean;
  createdAt: number;
  updatedAt: number;
  createdBy: string;
}

export interface Block {
  id: string;
  type: string;
  content: any;
  properties: any;
  parentId: string | null;
  order: number;
  position?: { x: number; y: number; width: number; height: number };
  style?: {
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
    borderRadius?: number;
    shadow?: any;
    opacity?: number;
    rotation?: number;
  };
  createdAt: number;
  updatedAt: number;
}

export interface ShapeModel {
  id: string;
  type: 'rectangle' | 'circle' | 'triangle' | 'diamond' | 'pentagon' | 'hexagon' | 'star' | 'heart' | 'arrow' | 'line' | 'curve' | string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  fill: string;
  stroke: string;
  strokeWidth: number;
  strokeStyle: 'solid' | 'dashed' | 'dotted' | 'dash-dot';
  rotation: number;
  opacity: number;
  cornerRadius: number;
  shadow: {
    enabled: boolean;
    color: string;
    blur: number;
    offsetX: number;
    offsetY: number;
  };
}

export interface ConnectorModel {
  id: string;
  type: 'straight' | 'elbow' | 'curve';
  start: {
    elementId: string;
    point: { x: number; y: number };
    attachmentPoint: string;
  };
  end: {
    elementId: string;
    point: { x: number; y: number };
    attachmentPoint: string;
  };
  style: {
    color: string;
    width: number;
    lineStyle: 'solid' | 'dashed' | 'dotted';
    arrowheadStart: 'none' | 'triangle' | 'circle' | 'square';
    arrowheadEnd: 'none' | 'triangle' | 'circle' | 'square';
    arrowheadSize: 'small' | 'medium' | 'large';
  };
  waypoints: { x: number; y: number }[];
}

export interface FrameModel {
  id: string;
  title: string;
  elements: string[]; // element IDs
  background: {
    type: 'color' | 'gradient' | 'image';
    value: string;
  };
  border: {
    color: string;
    width: number;
    style: string;
    radius: number;
  };
  padding: number;
  shadow: any;
  order: number;
  isPresentationSlide: boolean;
  presentationOrder: number;
}

export interface StickyNoteModel {
  id: string;
  content: string;
  color: 'yellow' | 'pink' | 'blue' | 'green' | 'orange' | 'purple' | 'white';
  sizeType: 'small' | 'medium' | 'large' | 'custom';
  position: { x: number; y: number };
  size: { width: number; height: number };
  collapsed: boolean;
  checklist: {
    text: string;
    checked: boolean;
  }[];
  attachments: string[];
  opacity: number;
}

export interface TagModel {
  id: string;
  name: string;
  color: string;
  documentIds: string[];
  createdAt: number;
}

export interface CollectionModel {
  id: string;
  name: string;
  description: string;
  documentIds: string[];
  coverImage: string;
  createdAt: number;
  updatedAt: number;
}

export interface CommentModel {
  id: string;
  content: string;
  authorId: string;
  elementId?: string;
  blockId?: string;
  parentId?: string;
  resolved: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface AIChatModel {
  id: string;
  documentId: string;
  messages: {
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
  }[];
  pinned: boolean;
  context: string;
  createdAt: number;
  updatedAt: number;
}

export interface VersionModel {
  id: string;
  documentId: string;
  snapshot: any;
  createdAt: number;
  createdBy: string;
}
