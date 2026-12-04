"use client";

import Image from "@tiptap/extension-image";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useId, useState } from "react";
import { useMediaPicker } from "./MediaPicker";

/**
 * The dashboard's text editor: headings, bold, italic, links, lists, quotes and images from the media library.
 * Posts its HTML in a hidden input named `name`; the server sanitises it (src/lib/sanitize.ts) before saving.
 * `pickImage`, when given, opens the media library and resolves to an image URL (Task 7); otherwise the image
 * button asks for a /media/… address.
 */
export function RichTextEditor({
  name,
  label,
  defaultValue = "",
  help,
  error,
  pickImage,
  onChange,
}: {
  /** Posts the HTML under this name; leave out when `onChange` holds the value (page sections). */
  name?: string;
  onChange?: (html: string) => void;
  label: string;
  defaultValue?: string;
  help?: string;
  error?: string;
  pickImage?: () => Promise<{ src: string; alt: string } | null>;
}) {
  const id = useId();
  const libraryPicker = useMediaPicker();
  const [html, setHtml] = useState(defaultValue);
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        strike: false,
        horizontalRule: false,
        underline: false,
        link: { openOnClick: false, autolink: true, protocols: ["mailto", "tel"] },
      }),
      Image,
    ],
    content: defaultValue,
    editorProps: {
      attributes: {
        id,
        "aria-labelledby": `${id}-label`,
        role: "textbox",
        "aria-multiline": "true",
        class: "rich-text min-h-48 space-y-3 px-4 py-3 font-body text-[16px] leading-7 focus:outline-none",
      },
    },
    onUpdate: ({ editor }) => {
      const next = editor.isEmpty ? "" : editor.getHTML();
      setHtml(next);
      onChange?.(next);
    },
  });

  const state = useEditorState({
    editor,
    selector: ({ editor }) =>
      editor
        ? {
            h2: editor.isActive("heading", { level: 2 }),
            h3: editor.isActive("heading", { level: 3 }),
            bold: editor.isActive("bold"),
            italic: editor.isActive("italic"),
            link: editor.isActive("link"),
            bullet: editor.isActive("bulletList"),
            ordered: editor.isActive("orderedList"),
            quote: editor.isActive("blockquote"),
          }
        : null,
  });

  const run = (fn: () => void) => () => {
    fn();
  };

  const setLink = () => {
    if (!editor) return;
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link address (https://…, mailto:… or tel:…). Leave empty to remove the link.", previous ?? "https://");
    if (url === null) return;
    if (url.trim() === "") editor.chain().focus().extendMarkRange("link").unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };

  const addImage = async () => {
    if (!editor) return;
    const fromLibrary = libraryPicker ? async () => { const m = await libraryPicker("image"); return m ? { src: m.url, alt: m.alt } : null; } : undefined;
    const chooser = pickImage ?? fromLibrary;
    const picked = chooser
      ? await chooser()
      : (() => {
          const src = window.prompt("Image address from the media library (starts with /media/)");
          return src ? { src: src.trim(), alt: window.prompt("Describe the image for people who cannot see it") ?? "" } : null;
        })();
    if (picked) editor.chain().focus().setImage({ src: picked.src, alt: picked.alt }).run();
  };

  const tools: { label: string; active?: boolean; onClick: () => void }[] = editor
    ? [
        { label: "Heading", active: state?.h2, onClick: run(() => editor.chain().focus().toggleHeading({ level: 2 }).run()) },
        { label: "Subheading", active: state?.h3, onClick: run(() => editor.chain().focus().toggleHeading({ level: 3 }).run()) },
        { label: "Bold", active: state?.bold, onClick: run(() => editor.chain().focus().toggleBold().run()) },
        { label: "Italic", active: state?.italic, onClick: run(() => editor.chain().focus().toggleItalic().run()) },
        { label: "Link", active: state?.link, onClick: setLink },
        { label: "Bullets", active: state?.bullet, onClick: run(() => editor.chain().focus().toggleBulletList().run()) },
        { label: "Numbers", active: state?.ordered, onClick: run(() => editor.chain().focus().toggleOrderedList().run()) },
        { label: "Quote", active: state?.quote, onClick: run(() => editor.chain().focus().toggleBlockquote().run()) },
        { label: "Image", onClick: () => void addImage() },
        { label: "Undo", onClick: run(() => editor.chain().focus().undo().run()) },
        { label: "Redo", onClick: run(() => editor.chain().focus().redo().run()) },
      ]
    : [];

  return (
    <div>
      <span id={`${id}-label`} className="mb-1 block font-semibold">
        {label}
      </span>
      {help ? <p className="mb-2 text-[13px] text-ink/60">{help}</p> : null}
      <div className={`border bg-white ${error ? "border-red-600" : "border-line"} focus-within:border-primary`}>
        <div role="toolbar" aria-label={`${label} formatting`} className="flex flex-wrap gap-1 border-b border-line bg-paper px-2 py-1.5">
          {tools.map((t) => (
            <button
              key={t.label}
              type="button"
              onClick={t.onClick}
              aria-pressed={t.active === undefined ? undefined : t.active}
              className={`px-2 py-1 text-[13px] ${t.active ? "bg-primary text-white" : "hover:bg-white"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <EditorContent editor={editor} />
      </div>
      {name ? <input type="hidden" name={name} value={html} /> : null}
      {error ? <p className="mt-1 text-[13px] text-red-700">{error}</p> : null}
    </div>
  );
}
