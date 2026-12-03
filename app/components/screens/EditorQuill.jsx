"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(
  async () => (await import("react-quill-new")).default,
  { ssr: false }
);

// 🛠️ Configuração da barra de ferramentas
const modules = {
  toolbar: {
    container: [
      // Desfazer / Refazer
      ["undo", "redo"],
      
      // Títulos e tamanho
      [{ header: [1, 2, 3, 4, 5, 6, false] }, { size: ["small", false, "large", "huge"] }],
      
      // Formatação básica
      ["bold", "italic", "underline", "strike", "code"],
      
      // Sobrescrito / Subscrito
      [{ script: "sub" }, { script: "super" }],
      
      // 🌈 Cores do texto e de fundo
      [{ color: [] }, { background: [] }],
      
      // Fonte
      [{ font: [] }],
      
      // Citações e blocos de código
      ["blockquote", "code-block"],
      
      // Listas e recuo
      [
        { list: "ordered" },
        { list: "bullet" },
        { indent: "-1" },
        { indent: "+1" },
      ],
      
      // Alinhamento
      [{ align: [] }, { direction: "ltr" }],
      
      // Mídia e links
      ["link", "image", "video"],
      
      // Limpar formatação
      ["clean"],
    ],
  },
};

export default function EditorQuill() {
  const [content, setContent] = useState("");

  return (
    <div
      style={{
        height: 400,
        margin: "0.5em",
        border: "1px solid #ccc",
        borderRadius: "8px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <ReactQuill
        theme="snow"
        value={content}
        onChange={setContent}
        modules={modules}
        placeholder="Escreva aqui..."
      />

      <style jsx global>{`
        .ql-container {
          flex: 1;
          overflow-y: auto;
        }
        .ql-editor {
          min-height: 100%;
          box-sizing: border-box;
        }
      `}</style>
    </div>
  );
}
