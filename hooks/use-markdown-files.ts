"use client"

import { useState, useEffect, useCallback } from "react"

export interface MarkdownFile {
  id: string
  name: string
  content: string
  createdAt: number
  updatedAt: number
}

const STORAGE_KEY = "markdown-notebook-files"

const defaultFile: MarkdownFile = {
  id: "welcome",
  name: "Welcome.md",
  content: `# Welcome to Markdown Notebook

This is a **lightweight** markdown editor with live preview.

## Features

- Write and edit markdown files
- Live preview as you type
- Manage multiple files
- Auto-saves to local storage
- Dark/Light theme toggle
- Resizable panels

## Markdown Syntax

### Text Formatting

**Bold text** and *italic text* and ~~strikethrough~~

### Lists

- Item 1
- Item 2
  - Nested item

1. First item
2. Second item

### Code

Inline \`code\` and code blocks:

\`\`\`javascript
const greeting = "Hello, World!";
console.log(greeting);
\`\`\`

### Blockquote

> This is a blockquote.
> It can span multiple lines.

### Links and Images

[Visit GitHub](https://github.com)

---

Start writing your own markdown files!
`,
  createdAt: Date.now(),
  updatedAt: Date.now(),
}

export function useMarkdownFiles() {
  const [files, setFiles] = useState<MarkdownFile[]>([])
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load files from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsedFiles = JSON.parse(stored) as MarkdownFile[]
        setFiles(parsedFiles)
        if (parsedFiles.length > 0) {
          setSelectedFileId(parsedFiles[0].id)
        }
      } catch {
        setFiles([defaultFile])
        setSelectedFileId(defaultFile.id)
      }
    } else {
      setFiles([defaultFile])
      setSelectedFileId(defaultFile.id)
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage whenever files change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(files))
    }
  }, [files, isLoaded])

  const selectedFile = files.find((f) => f.id === selectedFileId) || null

  const createFile = useCallback(() => {
    const newFile: MarkdownFile = {
      id: `file-${Date.now()}`,
      name: `Untitled-${files.length + 1}.md`,
      content: "# New Document\n\nStart writing here...",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    setFiles((prev) => [newFile, ...prev])
    setSelectedFileId(newFile.id)
  }, [files.length])

  const updateFileContent = useCallback((id: string, content: string) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, content, updatedAt: Date.now() } : f
      )
    )
  }, [])

  const renameFile = useCallback((id: string, name: string) => {
    const finalName = name.endsWith(".md") ? name : `${name}.md`
    setFiles((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, name: finalName, updatedAt: Date.now() } : f
      )
    )
  }, [])

  const deleteFile = useCallback(
    (id: string) => {
      setFiles((prev) => {
        const filtered = prev.filter((f) => f.id !== id)
        if (selectedFileId === id && filtered.length > 0) {
          setSelectedFileId(filtered[0].id)
        } else if (filtered.length === 0) {
          setSelectedFileId(null)
        }
        return filtered
      })
    },
    [selectedFileId]
  )

  return {
    files,
    selectedFile,
    selectedFileId,
    isLoaded,
    setSelectedFileId,
    createFile,
    updateFileContent,
    renameFile,
    deleteFile,
  }
}
