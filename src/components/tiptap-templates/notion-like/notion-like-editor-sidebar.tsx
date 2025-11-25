import { useState, useRef, useEffect, useCallback } from "react"
import type { Editor as TiptapEditor } from "@tiptap/react"
import { NotionEditorSidebarHeader } from "./notion-like-editor-sidebar-header"
import { NotionEditorSidebarBody } from "./notion-like-editor-sidebar-body"

const SIDEBAR_MIN_WIDTH = 400
const SIDEBAR_MAX_WIDTH = 700

export type NotionEditorSidebarProps = {
  editor: TiptapEditor | null
  isVisible: boolean
  pageInfo: any
}

export function NotionEditorSidebar({
  editor,
  isVisible,
  pageInfo,
}: NotionEditorSidebarProps) {
  const [sidebarWidth, setSidebarWidth] = useState(420)
  const [isResizingSidebar, setIsResizingSidebar] = useState(false)
  const sidebarResizeStartXRef = useRef(0)
  const sidebarResizeStartWidthRef = useRef(sidebarWidth)

  const handleSidebarResizeStart = useCallback(
    (event: React.MouseEvent | React.TouchEvent) => {
      const clientX =
        "touches" in event ? event.touches[0]?.clientX ?? 0 : event.clientX
      sidebarResizeStartXRef.current = clientX
      sidebarResizeStartWidthRef.current = sidebarWidth
      setIsResizingSidebar(true)
      document.body.style.cursor = "col-resize"
      event.preventDefault()
    },
    [sidebarWidth],
  )

  useEffect(() => {
    if (!isResizingSidebar) {
      return
    }

    const handlePointerMove = (clientX: number) => {
      const delta = sidebarResizeStartXRef.current - clientX
      const nextWidth = Math.min(
        Math.max(sidebarResizeStartWidthRef.current + delta, SIDEBAR_MIN_WIDTH),
        SIDEBAR_MAX_WIDTH,
      )
      setSidebarWidth(nextWidth)
    }

    const handleMouseMove = (event: MouseEvent) => {
      handlePointerMove(event.clientX)
    }

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        handlePointerMove(event.touches[0].clientX)
      }
    }

    const handlePointerEnd = () => {
      setIsResizingSidebar(false)
      document.body.style.cursor = ""
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handlePointerEnd)
    document.addEventListener("touchmove", handleTouchMove)
    document.addEventListener("touchend", handlePointerEnd)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handlePointerEnd)
      document.removeEventListener("touchmove", handleTouchMove)
      document.removeEventListener("touchend", handlePointerEnd)
    }
  }, [isResizingSidebar])

  return (
    <>
      {isVisible && (
        <div
          className="notion-like-editor-sidebar-resizer"
          onMouseDown={handleSidebarResizeStart}
          onTouchStart={handleSidebarResizeStart}
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize AI assistant panel"
          aria-valuemin={SIDEBAR_MIN_WIDTH}
          aria-valuemax={SIDEBAR_MAX_WIDTH}
          aria-valuenow={sidebarWidth}
        />
      )}
      <aside
        className={`notion-like-editor-sidebar ${isVisible ? "visible" : "hidden"} ${isResizingSidebar ? "resizing" : ""}`}
        style={{ width: `${sidebarWidth}px` }}
      >
        <NotionEditorSidebarHeader />
        <NotionEditorSidebarBody editor={editor} pageInfo={pageInfo} />
      </aside>
    </>
  )
}

