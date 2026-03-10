"use client"

import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import type { MarkdownFile } from "@/hooks/use-markdown-files"
import { Eye } from "lucide-react"

interface PreviewProps {
  file: MarkdownFile | null
}

export function Preview({ file }: PreviewProps) {
  if (!file) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-secondary/20 text-muted-foreground">
        <Eye className="mb-3 h-12 w-12 opacity-50" />
        <p className="text-sm">Preview will appear here</p>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-secondary/20">
      {/* Header */}
      <div className="flex items-center border-b border-border px-4 py-2">
        <h2 className="text-sm font-medium text-foreground">{file.name}</h2>
        <span className="ml-2 text-xs text-muted-foreground">Preview</span>
      </div>

      {/* Markdown Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <article className="prose prose-sm prose-neutral max-w-none dark:prose-invert">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <h1 className="mb-4 mt-6 border-b border-border pb-2 text-2xl font-bold text-foreground first:mt-0">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="mb-3 mt-5 text-xl font-semibold text-foreground">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="mb-2 mt-4 text-lg font-semibold text-foreground">
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="mb-3 leading-relaxed text-foreground">{children}</p>
              ),
              ul: ({ children }) => (
                <ul className="mb-3 ml-4 list-disc space-y-1 text-foreground">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="mb-3 ml-4 list-decimal space-y-1 text-foreground">
                  {children}
                </ol>
              ),
              li: ({ children }) => <li className="text-foreground">{children}</li>,
              blockquote: ({ children }) => (
                <blockquote className="my-3 border-l-4 border-muted-foreground/30 pl-4 italic text-muted-foreground">
                  {children}
                </blockquote>
              ),
              code: ({ className, children }) => {
                const isInline = !className
                if (isInline) {
                  return (
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
                      {children}
                    </code>
                  )
                }
                return (
                  <code className="block overflow-x-auto rounded-lg bg-muted p-3 font-mono text-sm text-foreground">
                    {children}
                  </code>
                )
              },
              pre: ({ children }) => (
                <pre className="my-3 overflow-x-auto rounded-lg bg-muted p-0">
                  {children}
                </pre>
              ),
              a: ({ href, children }) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  {children}
                </a>
              ),
              hr: () => <hr className="my-4 border-border" />,
              strong: ({ children }) => (
                <strong className="font-semibold text-foreground">{children}</strong>
              ),
              em: ({ children }) => <em className="italic">{children}</em>,
              del: ({ children }) => (
                <del className="text-muted-foreground line-through">{children}</del>
              ),
              table: ({ children }) => (
                <div className="my-3 overflow-x-auto">
                  <table className="min-w-full border-collapse border border-border">
                    {children}
                  </table>
                </div>
              ),
              th: ({ children }) => (
                <th className="border border-border bg-muted px-3 py-2 text-left font-semibold text-foreground">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border border-border px-3 py-2 text-foreground">
                  {children}
                </td>
              ),
            }}
          >
            {file.content}
          </ReactMarkdown>
        </article>
      </div>
    </div>
  )
}
