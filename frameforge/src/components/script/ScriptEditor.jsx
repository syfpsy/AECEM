import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import {
  IconBold, IconItalic, IconStrikethrough, IconH1, IconH2, IconH3,
  IconList, IconListNumbers, IconSeparator, IconArrowBackUp, IconArrowForwardUp,
  IconBlockquote
} from '@tabler/icons-react';

function MenuBar({ editor }) {
  if (!editor) return null;

  const buttons = [
    { action: () => editor.chain().focus().toggleBold().run(), active: editor.isActive('bold'), icon: IconBold, title: 'Bold' },
    { action: () => editor.chain().focus().toggleItalic().run(), active: editor.isActive('italic'), icon: IconItalic, title: 'Italic' },
    { action: () => editor.chain().focus().toggleStrike().run(), active: editor.isActive('strike'), icon: IconStrikethrough, title: 'Strikethrough' },
    null, // separator
    { action: () => editor.chain().focus().toggleHeading({ level: 1 }).run(), active: editor.isActive('heading', { level: 1 }), icon: IconH1, title: 'Heading 1' },
    { action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(), active: editor.isActive('heading', { level: 2 }), icon: IconH2, title: 'Heading 2' },
    { action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(), active: editor.isActive('heading', { level: 3 }), icon: IconH3, title: 'Heading 3' },
    null,
    { action: () => editor.chain().focus().toggleBulletList().run(), active: editor.isActive('bulletList'), icon: IconList, title: 'Bullet List' },
    { action: () => editor.chain().focus().toggleOrderedList().run(), active: editor.isActive('orderedList'), icon: IconListNumbers, title: 'Ordered List' },
    { action: () => editor.chain().focus().toggleBlockquote().run(), active: editor.isActive('blockquote'), icon: IconBlockquote, title: 'Quote' },
    { action: () => editor.chain().focus().setHorizontalRule().run(), icon: IconSeparator, title: 'Divider' },
    null,
    { action: () => editor.chain().focus().undo().run(), disabled: !editor.can().undo(), icon: IconArrowBackUp, title: 'Undo' },
    { action: () => editor.chain().focus().redo().run(), disabled: !editor.can().redo(), icon: IconArrowForwardUp, title: 'Redo' },
  ];

  return (
    <div className="flex items-center gap-0.5 p-2 border-b border-surface-700 flex-wrap">
      {buttons.map((btn, i) => {
        if (!btn) return <div key={i} className="w-px h-5 bg-surface-700 mx-1" />;
        const Icon = btn.icon;
        return (
          <button
            key={i}
            onClick={btn.action}
            disabled={btn.disabled}
            title={btn.title}
            className={`p-1.5 rounded transition-colors cursor-pointer border-none ${
              btn.active
                ? 'bg-primary-600/30 text-primary-400'
                : 'text-surface-400 hover:text-white hover:bg-surface-800'
            } ${btn.disabled ? 'opacity-30' : ''}`}
          >
            <Icon size={16} />
          </button>
        );
      })}
    </div>
  );
}

export default function ScriptEditor({ content, onSave, saving }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Write your scene script here...\n\nUse headings for scene descriptions, lists for shot breakdowns, and bold/italic for emphasis.',
      }),
    ],
    content: content || '',
    onUpdate: ({ editor }) => {
      onSave(editor.getJSON());
    },
  });

  return (
    <div className="bg-surface-800 rounded-lg border border-surface-700 flex flex-col h-full">
      <MenuBar editor={editor} />
      <div className="flex-1 overflow-y-auto">
        <EditorContent
          editor={editor}
          className="prose prose-invert max-w-none text-sm [&_.ProseMirror]:p-4 [&_.ProseMirror]:min-h-[400px] [&_.ProseMirror]:outline-none"
        />
      </div>
      {saving && (
        <div className="px-3 py-1.5 text-[10px] text-surface-500 border-t border-surface-700">
          Saving...
        </div>
      )}
    </div>
  );
}
