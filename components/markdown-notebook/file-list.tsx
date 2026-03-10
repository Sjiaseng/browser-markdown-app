"use client"

import { useState } from "react"
import { FilePlus, FileText, Trash2, Pencil, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { cn } from "@/lib/utils"
import type { MarkdownFile } from "@/hooks/use-markdown-files"

interface FileListProps {
  files: MarkdownFile[]
  selectedFileId: string | null
  onSelectFile: (id: string) => void
  onCreateFile: () => void
  onRenameFile: (id: string, name: string) => void
  onDeleteFile: (id: string) => void
}

export function FileList({
  files,
  selectedFileId,
  onSelectFile,
  onCreateFile,
  onRenameFile,
  onDeleteFile,
}: FileListProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState("")
  const [fileToDelete, setFileToDelete] = useState<MarkdownFile | null>(null)

  const startEditing = (file: MarkdownFile) => {
    setEditingId(file.id)
    setEditingName(file.name.replace(/\.md$/, ""))
  }

  const saveEdit = () => {
    if (editingId && editingName.trim()) {
      onRenameFile(editingId, editingName.trim())
    }
    setEditingId(null)
    setEditingName("")
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditingName("")
  }

  const confirmDelete = () => {
    if (fileToDelete) {
      onDeleteFile(fileToDelete.id)
      setFileToDelete(null)
    }
  }

  return (
    <div className="flex h-full flex-col bg-secondary/30">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border p-3">
        <h2 className="text-sm font-semibold text-foreground">Files</h2>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={onCreateFile}
          title="New file"
        >
          <FilePlus className="h-4 w-4" />
        </Button>
      </div>

      {/* File List */}
      <div className="flex-1 overflow-y-auto p-2">
        {files.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <FileText className="mb-2 h-8 w-8 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">No files yet</p>
            <Button
              variant="link"
              size="sm"
              className="mt-1"
              onClick={onCreateFile}
            >
              Create your first file
            </Button>
          </div>
        ) : (
          <ul className="space-y-1">
            {files.map((file) => (
              <li key={file.id}>
                {editingId === file.id ? (
                  <div className="flex items-center gap-1 rounded-md bg-background p-1.5">
                    <Input
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveEdit()
                        if (e.key === "Escape") cancelEdit()
                      }}
                      className="h-7 text-sm"
                      autoFocus
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 shrink-0"
                      onClick={saveEdit}
                    >
                      <Check className="h-3.5 w-3.5 text-green-600" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 shrink-0"
                      onClick={cancelEdit}
                    >
                      <X className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                  </div>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectFile(file.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        onSelectFile(file.id)
                      }
                    }}
                    className={cn(
                      "group flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors",
                      selectedFileId === file.id
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <FileText className="h-4 w-4 shrink-0" />
                    <span className="flex-1 truncate">{file.name}</span>
                    <div
                      className={cn(
                        "flex shrink-0 gap-0.5 opacity-0 transition-opacity group-hover:opacity-100",
                        selectedFileId === file.id && "opacity-100"
                      )}
                    >
                      <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                          "h-6 w-6",
                          selectedFileId === file.id
                            ? "hover:bg-primary-foreground/20 text-primary-foreground"
                            : "hover:bg-background"
                        )}
                        onClick={(e) => {
                          e.stopPropagation()
                          startEditing(file)
                        }}
                      >
                        <Pencil className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                          "h-6 w-6",
                          selectedFileId === file.id
                            ? "hover:bg-primary-foreground/20 text-primary-foreground"
                            : "hover:bg-background"
                        )}
                        onClick={(e) => {
                          e.stopPropagation()
                          setFileToDelete(file)
                        }}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!fileToDelete} onOpenChange={(open) => !open && setFileToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete File</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{fileToDelete?.name}&quot;? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
