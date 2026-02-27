"use client";

import { useCallback, useRef, useEffect, useMemo } from "react";
import { createReactEditorJS } from "react-editor-js";
import Paragraph from "@editorjs/paragraph";
import Header from "@editorjs/header";
import List from "@editorjs/list";
import Quote from "@editorjs/quote";
import ImageTool from "@editorjs/image";
// @ts-expect-error - @editorjs/embed has export resolution issues
import Embed from "@editorjs/embed";
import { convertHtmlToBlocks } from "html-to-editorjs";
import type { OutputData } from "@editorjs/editorjs";

const ReactEditorJS = createReactEditorJS();

function createTools(placeholder: string) {
  return {
    paragraph: {
      class: Paragraph,
      config: { placeholder },
    },
    header: {
      class: Header,
      config: {
        placeholder: "Enter heading",
        levels: [2, 3],
        defaultLevel: 2,
      },
    },
    list: { class: List, inlineToolbar: true },
    quote: Quote,
    image: {
      class: ImageTool,
      config: {
        uploader: {
          uploadByFile: async (file: File) => {
            const formData = new FormData();
            formData.append("file", file);
            const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
            if (!res.ok) throw new Error("Upload failed");
            const { url } = await res.json();
            const fullUrl = typeof window !== "undefined" ? `${window.location.origin}${url}` : url;
            return { success: 1, file: { url: fullUrl } };
          },
          uploadByUrl: async (url: string) => ({ success: 1, file: { url } }),
        },
      },
    },
    embed: {
      class: Embed,
      config: {
        services: { youtube: true, vimeo: true, twitter: true, instagram: true },
      },
    },
  };
}

interface EditorJsEditorProps {
  content: string;
  onChange: (jsonString: string) => void;
  placeholder?: string;
  editorRef?: React.MutableRefObject<{ save: () => Promise<OutputData> } | null>;
}

export default function EditorJsEditor({
  content,
  onChange,
  placeholder = "Write your content here... Add images, videos, and format text.",
  editorRef: externalRef,
}: EditorJsEditorProps) {
  const editorCore = useRef<{ save: () => Promise<OutputData> } | null>(null);

  const handleInitialize = useCallback(
    (instance: { save: () => Promise<OutputData> } | null) => {
      editorCore.current = instance;
      if (externalRef) externalRef.current = instance;
    },
    [externalRef]
  );

  const handleChange = useCallback(async () => {
    if (!editorCore.current) return;
    try {
      const data = await editorCore.current.save();
      onChange(JSON.stringify(data));
    } catch {
      /* editor not ready */
    }
  }, [onChange]);

  useEffect(() => {
    const id = setInterval(handleChange, 1500);
    return () => clearInterval(id);
  }, [handleChange]);

  const initialData = useMemo((): OutputData | undefined => {
    if (!content || !content.trim()) return undefined;
    try {
      if (content.trim().startsWith("{")) {
        const parsed = JSON.parse(content) as OutputData;
        if (parsed?.blocks?.length) return parsed;
      }
      if (typeof window !== "undefined" && content.trim().startsWith("<")) {
        const doc = new DOMParser().parseFromString(content, "text/html").body;
        const blocks = convertHtmlToBlocks(doc);
        return { blocks, version: "2" };
      }
    } catch {
      /* fallback to empty */
    }
    return undefined;
  }, [content]);

  const tools = useMemo(() => createTools(placeholder), [placeholder]);

  return (
    <div className="border border-input rounded-xl overflow-hidden bg-background [&_.ce-block__content]:max-w-none [&_.ce-toolbar__content]:max-w-none">
      <ReactEditorJS
        onInitialize={handleInitialize}
        defaultValue={initialData}
        tools={tools as never}
        placeholder={placeholder}
      />
    </div>
  );
}
