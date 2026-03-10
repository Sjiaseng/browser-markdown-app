"use client"

import { useState, useCallback, useEffect } from "react"
import { useTheme } from "next-themes"
import { useMarkdownFiles } from "@/hooks/use-markdown-files"
import { FileList } from "./file-list"
import { Editor } from "./editor"
import { Preview } from "./preview"
import { ResizableHandle } from "./resizable-handle"
import { Button } from "@/components/ui/button"
import {
  PanelLeftClose,
  PanelLeft,
  PanelRightClose,
  PanelRight,
  Sun,
  Moon,
  Monitor,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const MIN_FILE_LIST_WIDTH = 180
const MAX_FILE_LIST_WIDTH = 400
const MIN_EDITOR_HEIGHT_PERCENT = 30
const MAX_EDITOR_HEIGHT_PERCENT = 70

export function MarkdownNotebook() {
  const {
    files,
    selectedFile,
    selectedFileId,
    isLoaded,
    setSelectedFileId,
    createFile,
    updateFileContent,
    renameFile,
    deleteFile,
  } = useMarkdownFiles()

  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  const [showFileList, setShowFileList] = useState(true)
  const [showPreview, setShowPreview] = useState(true)
  const [fileListWidth, setFileListWidth] = useState(240)
  const [previewWidthPercent, setPreviewWidthPercent] = useState(50)
  const [editorHeightPercent, setEditorHeightPercent] = useState(50)
  const [isMobile, setIsMobile] = useState(false)

  // Mount detection for theme
  useEffect(() => {
    setMounted(true)
  }, [])

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleFileListResize = useCallback((delta: number) => {
    setFileListWidth((prev) =>
      Math.min(MAX_FILE_LIST_WIDTH, Math.max(MIN_FILE_LIST_WIDTH, prev + delta))
    )
  }, [])

  const handlePreviewResize = useCallback((delta: number) => {
    setPreviewWidthPercent((prev) => {
      const newPercent = prev - (delta / window.innerWidth) * 100
      return Math.min(70, Math.max(30, newPercent))
    })
  }, [])

  const handleVerticalResize = useCallback((delta: number) => {
    setEditorHeightPercent((prev) => {
      const containerHeight = window.innerHeight - 57 // header height
      const newPercent = prev + (delta / containerHeight) * 100
      return Math.min(
        MAX_EDITOR_HEIGHT_PERCENT,
        Math.max(MIN_EDITOR_HEIGHT_PERCENT, newPercent)
      )
    })
  }, [])

  if (!isLoaded) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Top Bar */}
      <header className="flex items-center justify-between border-b border-border px-4 py-2">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setShowFileList(!showFileList)}
            title={showFileList ? "Hide file list" : "Show file list"}
          >
            {showFileList ? (
              <PanelLeftClose className="h-4 w-4" />
            ) : (
              <PanelLeft className="h-4 w-4" />
            )}
          </Button>
          <h1 className="text-lg font-semibold text-foreground">
            Markdown Notebook
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                {mounted && resolvedTheme === "dark" ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4" />
                )}
                <span className="sr-only">Toggle theme</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => setTheme("light")}
                className={cn(theme === "light" && "bg-accent")}
              >
                <Sun className="mr-2 h-4 w-4" />
                Light
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setTheme("dark")}
                className={cn(theme === "dark" && "bg-accent")}
              >
                <Moon className="mr-2 h-4 w-4" />
                Dark
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setTheme("system")}
                className={cn(theme === "system" && "bg-accent")}
              >
                <Monitor className="mr-2 h-4 w-4" />
                System
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Preview Toggle - only show on desktop */}
          {!isMobile && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setShowPreview(!showPreview)}
              title={showPreview ? "Hide preview" : "Show preview"}
            >
              {showPreview ? (
                <PanelRightClose className="h-4 w-4" />
              ) : (
                <PanelRight className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      {isMobile ? (
        // Mobile Layout: Vertical stacking
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* File List - Collapsible */}
          {showFileList && (
            <aside className="h-48 shrink-0 border-b border-border">
              <FileList
                files={files}
                selectedFileId={selectedFileId}
                onSelectFile={setSelectedFileId}
                onCreateFile={createFile}
                onRenameFile={renameFile}
                onDeleteFile={deleteFile}
              />
            </aside>
          )}

          {/* Editor */}
          <div
            className="shrink-0 overflow-hidden"
            style={{ height: `${editorHeightPercent}%` }}
          >
            <Editor file={selectedFile} onContentChange={updateFileContent} />
          </div>

          {/* Vertical Resize Handle */}
          <ResizableHandle
            direction="vertical"
            onResize={handleVerticalResize}
          />

          {/* Preview - Always visible on mobile, below editor */}
          <div className="flex-1 overflow-hidden">
            <Preview file={selectedFile} />
          </div>
        </div>
      ) : (
        // Desktop Layout: Horizontal panels
        <div className="flex flex-1 overflow-hidden">
          {/* File List Panel */}
          {showFileList && (
            <>
              <aside
                className="shrink-0 overflow-hidden"
                style={{ width: fileListWidth }}
              >
                <FileList
                  files={files}
                  selectedFileId={selectedFileId}
                  onSelectFile={setSelectedFileId}
                  onCreateFile={createFile}
                  onRenameFile={renameFile}
                  onDeleteFile={deleteFile}
                />
              </aside>
              <ResizableHandle onResize={handleFileListResize} />
            </>
          )}

          {/* Editor Panel */}
          <main className="flex-1 overflow-hidden">
            <Editor file={selectedFile} onContentChange={updateFileContent} />
          </main>

          {/* Preview Panel */}
          {showPreview && (
            <>
              <ResizableHandle onResize={handlePreviewResize} />
              <aside
                className="shrink-0 overflow-hidden"
                style={{ width: `${previewWidthPercent}%` }}
              >
                <Preview file={selectedFile} />
              </aside>
            </>
          )}
        </div>
      )}
    </div>
  )
}
