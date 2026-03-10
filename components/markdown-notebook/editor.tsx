"use client"

import type { MarkdownFile } from "@/hooks/use-markdown-files"
import { FileText } from "lucide-react"

interface EditorProps {
  file: MarkdownFile | null
  onContentChange: (id: string, content: string) => void
}

export function Editor({ file, onContentChange }: EditorProps) {
  if (!file) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-background text-muted-foreground">
        <FileText className="mb-3 h-12 w-12 opacity-50" />
        <p className="text-sm">Select a file to start editing</p>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <div className="flex items-center">
          <h2 className="text-sm font-medium text-foreground">{file.name}</h2>
          <span className="ml-2 text-xs text-muted-foreground">Editor</span>
        </div>
      </div>

      {/* Textarea */}
      <textarea
        value={file.content}
        onChange={(e) => onContentChange(file.id, e.target.value)}
        className="flex-1 resize-none bg-background p-4 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        placeholder="Start writing markdown..."
        spellCheck={false}
      />
    </div>
  )
}
