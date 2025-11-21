import { useEffect, useRef } from "react"
import type { Editor as TiptapEditor } from "@tiptap/react"
import type { ChatMessage } from "./notion-like-editor-sidebar-body"

export type NotionEditorSidebarChatProps = {
  editor: TiptapEditor | null
  messages: ChatMessage[]
}

export function NotionEditorSidebarChat({
  editor,
  messages,
}: NotionEditorSidebarChatProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // 새 메시지가 추가되면 스크롤을 맨 아래로
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  if (!editor) {
    return (
      <div className="notion-like-editor-sidebar-chat">
        <div className="notion-like-editor-sidebar-chat-loading">
          <p>Editor is loading…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="notion-like-editor-sidebar-chat">
      <div className="notion-like-editor-sidebar-chat-messages">
        {messages.length === 0 ? (
          <p className="notion-like-editor-sidebar-chat-empty">
            Start a conversation with AI...
          </p>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`notion-like-editor-sidebar-chat-message notion-like-editor-sidebar-chat-message-${message.role}`}
            >
              <div className="notion-like-editor-sidebar-chat-message-content">
                {message.content}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  )
}

