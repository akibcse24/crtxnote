import { atom } from 'jotai';
import type {
  User,
  Workspace,
  DocumentModel,
  TagModel,
  CollectionModel
} from '../models/types';
import { v4 as uuidv4 } from 'uuid';

// --- Default Data / Mock Data ---

const defaultUser: User = {
  id: uuidv4(),
  name: 'Demo User',
  email: 'user@example.com',
  avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=6B5CE7&color=fff',
  settings: {
    theme: 'light',
    language: 'en',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    notifications: true,
  },
  createdAt: Date.now(),
  updatedAt: Date.now(),
};

const defaultWorkspace: Workspace = {
  id: uuidv4(),
  name: "My Workspace",
  icon: "Home",
  members: [{
    userId: defaultUser.id,
    role: 'owner',
    joinedAt: Date.now()
  }],
  permissions: {
    canEdit: true,
    canShare: true,
    canDelete: true,
  },
  createdAt: Date.now(),
  updatedAt: Date.now(),
};

const initialDocument: DocumentModel = {
  id: uuidv4(),
  title: 'Welcome to Affine Clone',
  icon: '📄',
  coverImage: '',
  blocks: [],
  mode: 'page',
  parentId: null,
  order: 0,
  tags: [],
  favorites: false,
  archived: false,
  trashed: false,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  createdBy: defaultUser.id,
};

// --- Atoms ---

// Current User State
export const userAtom = atom<User | null>(defaultUser);

// Workspace State
export const workspaceAtom = atom<Workspace | null>(defaultWorkspace);

// Documents list state
export const documentsAtom = atom<DocumentModel[]>([initialDocument]);

// Currently active document ID
export const activeDocumentIdAtom = atom<string | null>(initialDocument.id);

// Derived atom for the currently active document
export const activeDocumentAtom = atom(
  (get) => {
    const docs = get(documentsAtom);
    const activeId = get(activeDocumentIdAtom);
    return docs.find(doc => doc.id === activeId) || null;
  }
);

// Tags
export const tagsAtom = atom<TagModel[]>([]);

// Collections
export const collectionsAtom = atom<CollectionModel[]>([]);

// UI State Atoms
export const isSidebarOpenAtom = atom<boolean>(true);
export const isAIPanelOpenAtom = atom<boolean>(false);
export const searchQueryAtom = atom<string>("");
export const currentModeAtom = atom<'page' | 'edgeless'>('page');
