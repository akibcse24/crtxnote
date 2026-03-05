import { useEffect, useRef, useState } from 'react';
import { AffineEditorContainer } from '@blocksuite/presets';
import { Schema, DocCollection } from '@blocksuite/store';
import { AffineSchemas } from '@blocksuite/blocks';
import '@blocksuite/editor/themes/affine.css';
import { useAtom } from 'jotai';
import { activeDocumentAtom } from '../../store';
import { EdgelessToolbar } from './EdgelessToolbar';

export const EdgelessEditor = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [editor, setEditor] = useState<AffineEditorContainer | null>(null);
  const [activeDocument] = useAtom(activeDocumentAtom);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Initialize Schema
    const schema = new Schema().register(AffineSchemas);

    // 2. Initialize DocCollection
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
          title: new doc.Text(activeDocument?.title || 'Welcome to AFFiNE Edgeless Mode'),
        });
        doc.addBlock('affine:surface', {}, pageBlockId);
        const noteBlockId = doc.addBlock('affine:note', {}, pageBlockId);

        doc.addBlock('affine:paragraph', {
          text: new doc.Text('Switch to page mode to edit this text or add shapes in edgeless mode.'),
        }, noteBlockId);
      });
    }

    // 5. Initialize the Editor Container
    const editorContainer = new AffineEditorContainer();
    editorContainer.doc = doc;
    editorContainer.mode = 'edgeless';

    // Attach to the DOM
    containerRef.current.appendChild(editorContainer);
    setEditor(editorContainer);

    return () => {
      if (containerRef.current && editorContainer) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [activeDocument?.id]);

  return (
    <div className="flex-1 w-full h-full relative overflow-hidden bg-background-alt">
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Absolute Toolbar injected over canvas */}
      {editor && <EdgelessToolbar editor={editor} />}
    </div>
  );
};
