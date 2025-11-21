import { useState, useRef, useEffect } from "react"
import type { Editor as TiptapEditor } from "@tiptap/react"

// --- UI Primitives ---
import { Button } from "@/components/tiptap-ui-primitive/button"

// --- Icons ---
import { PaperclipIcon } from "@/components/tiptap-icons/paperclip-icon"
import { SearchIcon } from "@/components/tiptap-icons/search-icon"
import { ArrowUpIcon } from "@/components/tiptap-icons/arrow-up-icon"

export type NotionEditorSidebarInputProps = {
  editor: TiptapEditor | null
  onSendMessage: (message: string) => void
}

const MIN_ROWS = 2
const MAX_ROWS = 5

export function NotionEditorSidebarInput({
  editor,
  onSendMessage,
}: NotionEditorSidebarInputProps) {
  const [message, setMessage] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // textarea 높이 자동 조절
  useEffect(() => {
    if (!textareaRef.current) return

    const textarea = textareaRef.current
    // 높이를 초기화하여 정확한 scrollHeight 계산
    textarea.style.height = "auto"
    
    const lineHeight = parseFloat(
      window.getComputedStyle(textarea).lineHeight || "1.5"
    )
    const paddingTop = parseFloat(
      window.getComputedStyle(textarea).paddingTop || "0.5"
    )
    const paddingBottom = parseFloat(
      window.getComputedStyle(textarea).paddingBottom || "0.5"
    )
    
    const minHeight = lineHeight * MIN_ROWS + paddingTop + paddingBottom
    const maxHeight = lineHeight * MAX_ROWS + paddingTop + paddingBottom
    
    const scrollHeight = textarea.scrollHeight
    
    if (scrollHeight <= minHeight) {
      textarea.style.height = `${minHeight}rem`
      textarea.style.overflowY = "hidden"
    } else if (scrollHeight >= maxHeight) {
      textarea.style.height = `${maxHeight}rem`
      textarea.style.overflowY = "auto"
    } else {
      textarea.style.height = `${scrollHeight}px`
      textarea.style.overflowY = "hidden"
    }
  }, [message])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleSend = () => {
    if (!message.trim() || !editor) return
    onSendMessage(message)
    setMessage("")
    if (textareaRef.current) {
      const lineHeight = parseFloat(
        window.getComputedStyle(textareaRef.current).lineHeight || "1.5"
      )
      const paddingTop = parseFloat(
        window.getComputedStyle(textareaRef.current).paddingTop || "0.5"
      )
      const paddingBottom = parseFloat(
        window.getComputedStyle(textareaRef.current).paddingBottom || "0.5"
      )
      const minHeight = lineHeight * MIN_ROWS + paddingTop + paddingBottom
      textareaRef.current.style.height = `${minHeight}rem`
      textareaRef.current.style.overflowY = "hidden"
    }
  }

  const handleAttachFile = () => {
    // TODO: 파일 첨부 로직
    console.log("Attach file")
  }

  const handleWebSearch = () => {
    // TODO: 웹 검색 로직
    console.log("Web search")
  }

  return (
    <div className="notion-like-editor-sidebar-input">
      <div className="notion-like-editor-sidebar-input-textarea-wrapper">
        <textarea
          ref={textareaRef}
          className="notion-like-editor-sidebar-input-textarea"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message... (Shift+Enter for new line)"
        />
      </div>
      <div className="notion-like-editor-sidebar-input-actions">
        <Button
          onClick={handleAttachFile}
          aria-label="Attach file"
          data-style="ghost"
          className="notion-like-editor-sidebar-input-action-button"
        >
          <PaperclipIcon className="tiptap-button-icon" />
        </Button>
        <Button
          onClick={handleWebSearch}
          aria-label="Web search"
          data-style="ghost"
          className="notion-like-editor-sidebar-input-action-button"
        >
          <SearchIcon className="tiptap-button-icon" />
        </Button>
        {/* 모델 셀렉트박스는 잠시 숨김 */}
        {/* <select
          className="notion-like-editor-sidebar-input-model-select"
          defaultValue="gpt-4"
        >
          <option value="gpt-4">GPT-4</option>
          <option value="gpt-3.5">GPT-3.5</option>
        </select> */}
        <Button
          onClick={handleSend}
          aria-label="Send message"
          data-style="ghost"
          className="notion-like-editor-sidebar-input-send-button"
          disabled={!message.trim()}
        >
          <ArrowUpIcon className="tiptap-button-icon" />
        </Button>
      </div>
    </div>
  )
}

