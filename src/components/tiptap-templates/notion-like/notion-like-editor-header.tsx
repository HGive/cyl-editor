import { useContext } from "react"
import { EditorContext } from "@tiptap/react"

import { ThemeToggle } from "@/components/tiptap-templates/notion-like/notion-like-editor-theme-toggle"

// --- Tiptap UI ---
import { UndoRedoButton } from "@/components/tiptap-ui/undo-redo-button"
import { TextAlignButton } from "@/components/tiptap-ui/text-align-button"
import { ImageUploadButton } from "@/components/tiptap-ui/image-upload-button"

// --- Table Node UI ---
import { TableTriggerButton } from "@/components/tiptap-node/table-node/ui/table-trigger-button/table-trigger-button"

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
  const { editor } = useContext(EditorContext)!

  return (
    <header className="notion-like-editor-header">
      <div className="notion-like-editor-header-actions notion-like-editor-header-left">
        <Button
          onClick={() => {
            if (editor) {
              const json = editor.getJSON()
              console.log(json)
              alert(JSON.stringify(json, null, 2))
            }
          }}
          data-style="ghost"
        >
          Show JSON
        </Button>
      </div>
      <div className="notion-like-editor-header-middle">
      <ButtonGroup orientation="horizontal">
          <TextAlignButton align="left" editor={editor} />
          <TextAlignButton align="center" editor={editor} />
          <TextAlignButton align="right" editor={editor} />
          <TextAlignButton align="justify" editor={editor} />
        </ButtonGroup>

        <Separator />

        <TableTriggerButton editor={editor} />

        <Separator />

        <ImageUploadButton editor={editor} />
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
