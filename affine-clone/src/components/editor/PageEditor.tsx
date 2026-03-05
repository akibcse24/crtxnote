import { useEffect, useRef, useState } from 'react';
import { AffineEditorContainer } from '@blocksuite/presets';
import { Schema, DocCollection } from '@blocksuite/store';
import { AffineSchemas } from '@blocksuite/blocks';
import '@blocksuite/editor/themes/affine.css';
import { useAtom } from 'jotai';
import { activeDocumentAtom } from '../../store';

export const PageEditor = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [_, setEditor] = useState<AffineEditorContainer | null>(null);
  const [activeDocument] = useAtom(activeDocumentAtom);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Initialize Schema
    const schema = new Schema().register(AffineSchemas);

    // 2. Initialize DocCollection (Workspace Replacement)
    const collection = new DocCollection({ id: activeDocument?.id || 'demo-workspace', schema });

    // 3. Create a Document
    const docId = activeDocument?.id || 'demo-doc';
    let doc = collection.getDoc(docId);
    if (!doc) {
      doc = collection.createDoc({ id: docId });
    }

    if (!doc) return;

    // 4. Load initial blocks into the document
    if (!doc.loaded) {
      doc.load(() => {
        if (!doc) return;
        const pageBlockId = doc.addBlock('affine:page', {
          title: new doc.Text(activeDocument?.title || 'Welcome to AFFiNE Page Mode'),
        });
        doc.addBlock('affine:surface', {}, pageBlockId);
        const noteBlockId = doc.addBlock('affine:note', {}, pageBlockId);

        doc.addBlock('affine:paragraph', {
          text: new doc.Text('Start typing here... Try using the / command for blocks!'),
        }, noteBlockId);
      });
    }

    // 5. Initialize the Editor Container
    const editorContainer = new AffineEditorContainer();
    editorContainer.doc = doc;
    editorContainer.mode = 'page';

    // Auto focus the editor
    editorContainer.autofocus = true;

    // Attach to the DOM
    containerRef.current.appendChild(editorContainer);
    setEditor(editorContainer);

    return () => {
      if (containerRef.current && editorContainer) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [activeDocument?.id]); // Re-initialize when document changes

  return (
    <div className="flex-1 overflow-y-auto bg-white flex justify-center w-full h-full custom-scrollbar">
      <div
        ref={containerRef}
        className="w-full max-w-4xl px-12 py-16"
      />
    </div>
  );
};
