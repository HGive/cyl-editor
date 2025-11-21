import { useState } from "react"
import type { Editor as TiptapEditor } from "@tiptap/react"
import { NotionEditorSidebarChat } from "./notion-like-editor-sidebar-chat"
import { NotionEditorSidebarInput } from "./notion-like-editor-sidebar-input"

export type NotionEditorSidebarBodyProps = {
  editor: TiptapEditor | null
}

export type ChatMessage = {
  id: string
  role: "user" | "ai"
  content: string
  timestamp: Date
}

export function NotionEditorSidebarBody({
  editor,
}: NotionEditorSidebarBodyProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])

  const getMockAiResponse = (userMessage: string): string => {
    // 테스트용 마크다운 응답 생성
    const responses = [
      `안녕하세요! 질문해주셔서 감사합니다.

## 주요 내용

귀하의 질문에 대해 다음과 같이 답변드립니다:

- **첫 번째 포인트**: 이것은 중요한 내용입니다
- **두 번째 포인트**: 추가로 고려해야 할 사항입니다
- **세 번째 포인트**: 마지막으로 확인할 부분입니다

### 상세 설명

이 부분은 더 자세한 설명을 포함합니다. \`코드 예시\`도 포함할 수 있습니다.

**강조할 내용**은 볼드로 표시되며, *이탤릭*도 사용할 수 있습니다.`,

      `## 연구 노트 작성 가이드

연구 노트를 작성할 때 다음 사항을 고려하세요:

1. **명확한 구조**: 논리적인 흐름을 유지하세요
2. **참고 자료**: 인용과 출처를 명확히 표시하세요
3. **데이터 정리**: 실험 결과를 체계적으로 기록하세요

### 코드 예시

\`\`\`javascript
function example() {
  return "Hello, World!";
}
\`\`\`

이런 식으로 코드 블록도 사용할 수 있습니다.`,

      `## 분석 결과

귀하의 요청에 대한 분석 결과입니다.

### 주요 발견사항

- **발견 1**: 중요한 발견 내용
- **발견 2**: 추가 발견 내용

### 결론

이러한 분석을 통해 다음과 같은 결론을 도출할 수 있습니다.`,

      `## 제안사항

다음과 같은 제안을 드립니다:

### 단계별 접근

1. **1단계**: 초기 설정
2. **2단계**: 실행 및 모니터링
3. **3단계**: 결과 분석

**참고**: 이 과정에서 주의해야 할 점이 있습니다.`
    ]

    // 사용자 메시지에 따라 다른 응답 반환 (간단한 로직)
    const index = userMessage.length % responses.length
    return responses[index]
  }

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])

    // 테스트용 AI 응답 추가 (마크다운 포함)
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "ai",
        content: getMockAiResponse(content),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
    }, 800)
  }

  return (
    <div className="notion-like-editor-sidebar-body">
      <NotionEditorSidebarChat editor={editor} messages={messages} />
      <NotionEditorSidebarInput editor={editor} onSendMessage={handleSendMessage} />
    </div>
  )
}

