// Abstract Firestore adapter implementation for Affine Clone Data Models
// Designed to be hooked up to Firebase when initializing the real backend
import type {
  User, Workspace, DocumentModel
} from '../models/types';

export interface FirestoreConfig {
  projectId: string;
  apiKey: string;
}

export class FirestoreAdapter {
  constructor(config: FirestoreConfig) {
    // this.app = initializeApp(config);
    // this.db = getFirestore(this.app);
    console.log('[Firestore] Initialized with config:', config);
  }

  async getUser(userId: string): Promise<User | null> {
    console.log(`[Firestore] Fetching user ${userId}`);
    // return (await getDoc(doc(this.db, 'users', userId))).data() as User;
    return null;
  }

  async getWorkspace(workspaceId: string): Promise<Workspace | null> {
    console.log(`[Firestore] Fetching workspace ${workspaceId}`);
    return null;
  }

  async getDocument(documentId: string): Promise<DocumentModel | null> {
    console.log(`[Firestore] Fetching document ${documentId}`);
    return null;
  }

  async saveDocument(document: DocumentModel): Promise<void> {
    console.log(`[Firestore] Saving document ${document.id}`);
    // await setDoc(doc(this.db, 'documents', document.id), document);
  }

  async syncYjsUpdate(documentId: string, update: Uint8Array): Promise<void> {
    // Blocksuite syncs via Yjs updates. These can be pushed as blobs or Base64 to Firestore.
    console.log(`[Firestore] Syncing YJS update for doc ${documentId}, size: ${update.byteLength}`);
  }
}

// Singleton placeholder instance
export const db = new FirestoreAdapter({
  projectId: 'demo-project',
  apiKey: 'demo-key'
});
