import { ThemeToggle } from "@/components/tiptap-templates/notion-like/notion-like-editor-theme-toggle"

// --- Tiptap UI ---
import { UndoRedoButton } from "@/components/tiptap-ui/undo-redo-button"

// --- UI Primitives ---
import { Separator } from "@/components/tiptap-ui-primitive/separator"
import { ButtonGroup } from "@/components/tiptap-ui-primitive/button"
import { Button } from "@/components/tiptap-ui-primitive/button"

// --- Icons ---
import { ChevronRightIcon } from "@/components/tiptap-icons/chevron-right-icon"
import { PanelRightIcon } from "@/components/tiptap-icons/panel-right-icon"

// --- Styles ---
import "@/components/tiptap-templates/notion-like/notion-like-editor-header.scss"

import { CollaborationUsers } from "@/components/tiptap-templates/notion-like/notion-like-editor-collaboration-users"

export type NotionEditorHeaderProps = {
  isSidebarVisible: boolean
  onToggleSidebar: () => void
}

export function NotionEditorHeader({
  isSidebarVisible,
  onToggleSidebar,
}: NotionEditorHeaderProps) {
  return (
    <header className="notion-like-editor-header">
      <div className="notion-like-editor-header-actions notion-like-editor-header-left">

      </div>
      <div className="notion-like-editor-header-right">
        <ButtonGroup orientation="horizontal">
          <UndoRedoButton action="undo" />
          <UndoRedoButton action="redo" />
        </ButtonGroup>

        <Separator />

        <ThemeToggle />

        <Separator />

        <Button
          onClick={onToggleSidebar}
          aria-label={isSidebarVisible ? "Hide sidebar" : "Show sidebar"}
          data-style="ghost"
        >
          {isSidebarVisible ? (
            <ChevronRightIcon className="tiptap-button-icon" />
          ) : (
            <PanelRightIcon className="tiptap-button-icon" />
          )}
        </Button>

        {/* <CollaborationUsers /> */}
      </div>
    </header>
  )
}
