import { useState } from "react"
import type { Editor as TiptapEditor } from "@tiptap/react"
import { NotionEditorSidebarChat } from "./notion-like-editor-sidebar-chat"
import { NotionEditorSidebarInput } from "./notion-like-editor-sidebar-input"
import { aiPostAPI } from "@/api/commonApi"

export type NotionEditorSidebarBodyProps = {
  editor: TiptapEditor | null
  pageInfo: any
}

export type ChatMessage = {
  id: string
  role: "user" | "ai"
  content: string
  timestamp: Date
}

export function NotionEditorSidebarBody({
  editor,
  pageInfo,
}: NotionEditorSidebarBodyProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])

    try {
      // AI API 요청
      const response = await aiPostAPI("/api/agent/process", {
        user_query: content.trim(),
        note_template_name: null,
        editor_contents: editor?.getJSON() ?? null,
        request_type: 'chat',
        page_cd: pageInfo.page_cd,
        page_title : pageInfo.page_title
      })

      // 응답 처리 (백엔드 응답 구조에 따라 조정 필요)
      const aiContent = response.response.response;

      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "ai",
        content: aiContent,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiMessage])
    } catch (error) {
      console.error("AI API 요청 실패:", error)
      
      // 에러 메시지 표시
      const errorMessage: ChatMessage = {
        id: `ai-error-${Date.now()}`,
        role: "ai",
        content: "죄송합니다. 요청을 처리하는 중 오류가 발생했습니다.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    }
  }

  return (
    <div className="notion-like-editor-sidebar-body">
      <NotionEditorSidebarChat editor={editor} messages={messages} />
      <NotionEditorSidebarInput editor={editor} onSendMessage={handleSendMessage} />
    </div>
  )
}

