# AI 사이드바 채팅 기능 구현 가이드라인

## 📋 개요

사이드바 채팅창에서 AI에게 요청하면 에디터에 반영하고, 변경사항을 시각적으로 표시하는 기능을 구현합니다.

## 🎯 목표 기능

1. **사이드바 채팅창에서 AI 요청**
   - 사용자가 채팅창에 메시지 입력
   - AI에게 요청 전송

2. **에디터에 반영**
   - AI 응답을 에디터에 생성/수정
   - 기존 Tiptap AI Extension 활용

3. **변경사항 시각화**
   - 생성된 부분: 초록색 하이라이트
   - 삭제된 부분: 붉은색 하이라이트
   - Accept/Reject 버튼 표시

4. **채팅창에 결과 표시**
   - AI 응답 완료 후 채팅창에 결과 메시지 표시
   - 예: "에디터에 요청한 사항을 반영했습니다"

## 🏗️ 아키텍처 설계

### 1. 상태 관리 구조

```
┌─────────────────────────────────────┐
│   ChatContext (전역 상태 관리)      │
│   - messages: ChatMessage[]         │
│   - currentRequest: RequestState    │
│   - addMessage()                    │
│   - sendRequest()                   │
└─────────────────────────────────────┘
           │
           ├───> SidebarChat (메시지 표시)
           ├──> SidebarInput (입력 처리)
           └──> Editor (변경사항 적용)
```

### 2. 데이터 흐름

```
사용자 입력
    ↓
SidebarInput.handleSend()
    ↓
ChatContext.sendRequest()
    ↓
Editor.aiTextPrompt() (기존 Tiptap AI Extension)
    ↓
변경사항 추적 (DocumentSnapshot)
    ↓
Decoration 적용 (초록/빨강 하이라이트)
    ↓
Accept/Reject 버튼 표시
    ↓
ChatContext.addMessage() (결과 메시지)
```

## 📦 구현 단계

### Phase 1: 채팅 상태 관리 및 UI

#### 1.1 ChatContext 생성
- **파일**: `src/contexts/chat-context.tsx`
- **기능**:
  - 메시지 배열 관리
  - 현재 요청 상태 관리
  - 메시지 추가/삭제 함수

#### 1.2 SidebarChat 컴포넌트 구현
- **파일**: `src/components/tiptap-templates/notion-like/notion-like-editor-sidebar-chat.tsx`
- **기능**:
  - 메시지 목록 표시
  - 사용자/AI 메시지 구분
  - 로딩 상태 표시
  - 결과 메시지 표시

#### 1.3 SidebarInput 컴포넌트 개선
- **파일**: `src/components/tiptap-templates/notion-like/notion-like-editor-sidebar-input.tsx`
- **기능**:
  - ChatContext와 연동
  - 메시지 전송 로직 구현

### Phase 2: 에디터 연동

#### 2.1 AI 요청 처리
- **파일**: `src/hooks/use-ai-sidebar-chat.ts`
- **기능**:
  - 채팅 메시지를 AI 프롬프트로 변환
  - `editor.chain().aiTextPrompt()` 호출
  - 에디터 상태 모니터링

#### 2.2 변경사항 추적
- **파일**: `src/lib/ai-diff-tracker.ts`
- **기능**:
  - AI 요청 전 문서 스냅샷 저장
  - AI 응답 후 문서 스냅샷 비교
  - 추가/삭제된 부분 식별

### Phase 3: 시각화 (Decoration)

#### 3.1 Diff Decoration Extension
- **파일**: `src/components/tiptap-extension/ai-diff-extension.ts`
- **기능**:
  - ProseMirror Decoration을 사용한 하이라이트
  - 추가된 텍스트: 초록색 배경
  - 삭제된 텍스트: 붉은색 배경 + 취소선

#### 3.2 Accept/Reject 버튼
- **파일**: `src/components/tiptap-ui/ai-diff-actions/ai-diff-actions.tsx`
- **기능**:
  - 변경사항이 있을 때만 표시
  - Accept: 변경사항 적용, Decoration 제거
  - Reject: 변경사항 취소, 원래 상태로 복원

### Phase 4: 통합 및 최적화

#### 4.1 에디터에 Extension 추가
- `notion-like-editor.tsx`에 `AiDiffExtension` 추가

#### 4.2 스타일링
- 초록색/빨간색 하이라이트 스타일
- Accept/Reject 버튼 스타일

#### 4.3 에러 처리
- AI 요청 실패 시 에러 메시지 표시
- 네트워크 오류 처리

## 🔧 기술 스택 활용

### 기존 Tiptap 기능 활용
1. **`@tiptap-pro/extension-ai`**
   - `aiTextPrompt()`: AI 텍스트 생성
   - `aiAccept()`: 변경사항 적용
   - `aiReject()`: 변경사항 취소

2. **ProseMirror Decoration**
   - `Decoration.inline()`: 인라인 하이라이트
   - `Decoration.node()`: 노드 전체 하이라이트
   - `DecorationSet`: 여러 Decoration 관리

3. **Transaction & Document**
   - 문서 스냅샷 저장/비교
   - 변경사항 추적

## 📝 주요 구현 포인트

### 1. 문서 스냅샷 비교

```typescript
// 요청 전 스냅샷
const beforeSnapshot = editor.state.doc.toJSON()

// AI 응답 후
const afterSnapshot = editor.state.doc.toJSON()

// diff 계산 (간단한 버전)
// 실제로는 더 정교한 diff 알고리즘 필요
```

### 2. Decoration 적용

```typescript
// 추가된 텍스트에 초록색 하이라이트
Decoration.inline(from, to, {
  class: 'ai-diff-added',
  style: 'background-color: #dcfce7'
})

// 삭제된 텍스트에 빨간색 하이라이트
Decoration.inline(from, to, {
  class: 'ai-diff-deleted',
  style: 'background-color: #ffe4e6; text-decoration: line-through'
})
```

### 3. Accept/Reject 처리

```typescript
// Accept: Decoration 제거, 변경사항 유지
editor.commands.aiAccept()
removeDiffDecorations()

// Reject: 원래 상태로 복원
editor.commands.aiReject()
restoreDocumentSnapshot(beforeSnapshot)
```

## 🎨 UI/UX 고려사항

1. **로딩 상태**
   - AI 응답 대기 중 스피너 표시
   - 채팅창에 "AI가 작성 중..." 메시지

2. **결과 메시지**
   - 자연스러운 한국어 메시지
   - 예: "에디터에 요청하신 내용을 반영했습니다"

3. **버튼 위치**
   - Accept/Reject 버튼은 변경사항 근처에 표시
   - 또는 채팅창에 표시

4. **스크롤 처리**
   - 새 메시지 추가 시 자동 스크롤
   - 에디터 변경사항으로 자동 스크롤

## ⚠️ 주의사항

1. **성능**
   - 큰 문서의 경우 diff 계산이 느릴 수 있음
   - Debounce/Throttle 적용 고려

2. **메모리**
   - 문서 스냅샷 저장 시 메모리 사용량 증가
   - 불필요한 스냅샷 정리 필요

3. **동시성**
   - 여러 AI 요청이 동시에 발생하지 않도록 제어
   - 현재 요청이 진행 중이면 새 요청 차단

## 🚀 다음 단계

1. Phase 1부터 순차적으로 구현
2. 각 Phase 완료 후 테스트
3. 사용자 피드백 반영
4. 성능 최적화

