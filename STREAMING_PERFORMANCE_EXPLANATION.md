# Tiptap 스트리밍 성능 설명

## 🔍 핵심 답변

**아니요, `setContent()`로 전체 HTML/JSON을 계속 반영하지 않습니다!**

Tiptap은 **증분적 삽입(Incremental Insertion)** 방식을 사용하여 성능 문제가 거의 없습니다.

## 📊 실제 동작 방식

### 1. 스트리밍 데이터 흐름

```
OpenAI API (SSE 스트림)
    ↓
openai-resolver.ts
    ↓
ReadableStream<Uint8Array> (각 청크는 작은 텍스트 조각)
    ↓
Tiptap AI Extension 내부
    ↓
ProseMirror Transaction (증분 업데이트)
    ↓
DOM (변경된 부분만 업데이트)
```

### 2. 코드에서 확인한 실제 처리 방식

```typescript
// openai-resolver.ts (172-174줄)
if (content) {
  controller.enqueue(encoder.encode(content))  // 작은 텍스트 청크만 전송
}
```

각 청크는 예를 들어:
- "안녕하세요" → " 여러분" → " 오늘은" → " 좋은 날씨네요"

이런 식으로 **작은 조각들**이 순차적으로 전송됩니다.

### 3. Tiptap이 받은 청크를 어떻게 처리하는가?

**추정되는 내부 동작** (Tiptap AI Extension 소스 기반):

```typescript
// Tiptap AI Extension 내부 (추정)
async function processStream(stream: ReadableStream<Uint8Array>) {
  const reader = stream.getReader()
  let accumulatedText = ""
  
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    
    // 청크를 텍스트로 변환
    const chunk = decoder.decode(value)
    accumulatedText += chunk
    
    // ⭐ 핵심: 전체 문서를 다시 설정하지 않음!
    // 대신 현재 커서 위치에 텍스트만 추가
    editor.chain()
      .insertContent(chunk)  // 또는 insertText(chunk)
      .run()
  }
}
```

### 4. ProseMirror의 Transaction 시스템

ProseMirror는 **변경된 부분만** DOM에 반영합니다:

```typescript
// ProseMirror 내부 (간소화)
function applyTransaction(tr: Transaction) {
  // 1. 문서 구조만 업데이트 (메모리 내)
  const newDoc = tr.doc
  
  // 2. 변경된 부분만 찾아서 DOM 업데이트
  const changedRanges = tr.changes
  changedRanges.forEach(range => {
    // 해당 범위의 DOM만 업데이트
    updateDOM(range.from, range.to)
  })
}
```

## ✅ 성능이 좋은 이유

### 1. **증분 업데이트**
- 전체 문서를 다시 렌더링하지 않음
- 변경된 텍스트 노드만 업데이트
- React의 Virtual DOM과 유사한 개념

### 2. **작은 청크 단위 처리**
- 각 청크는 보통 몇 글자~몇 단어
- 예: "안녕하세요" (5글자) → " 여러분" (4글자)
- 작은 변경사항만 DOM에 반영

### 3. **ProseMirror의 효율적인 렌더링**
- 변경된 노드만 찾아서 업데이트
- 불필요한 DOM 조작 최소화
- 브라우저 리플로우/리페인트 최소화

### 4. **비동기 처리**
- 스트리밍은 비동기로 처리
- UI 스레드를 블로킹하지 않음
- 사용자가 타이핑하는 동안에도 부드럽게 작동

## 📈 성능 비교

### ❌ 나쁜 방식 (setContent 사용)
```typescript
// 매번 전체 문서를 다시 설정
editor.commands.setContent(fullHTML)  // 느림! ❌
```

**문제점:**
- 전체 문서를 파싱해야 함
- 전체 DOM을 다시 렌더링
- 큰 문서일수록 느려짐
- 사용자 입력이 끊김

### ✅ 좋은 방식 (insertContent 사용)
```typescript
// 변경된 부분만 추가
editor.chain().insertContent(chunk).run()  // 빠름! ✅
```

**장점:**
- 작은 변경사항만 처리
- DOM 업데이트 최소화
- 큰 문서에서도 빠름
- 부드러운 사용자 경험

## 🔬 실제 코드 예시

프로젝트의 `useNoteStreamProcessor.js`를 보면:

```javascript
// 32줄: 각 청크를 insertContent로 추가
editor.chain().focus().insertContent(chunk).run();
```

이것이 바로 **증분 업데이트** 방식입니다!

## 🎯 결론

1. **전체 문서를 다시 설정하지 않음**
   - `setContent()` 사용 안 함
   - `insertContent()` 또는 `insertText()` 사용

2. **성능 문제 거의 없음**
   - 작은 청크 단위로 처리
   - 변경된 부분만 DOM 업데이트
   - ProseMirror의 효율적인 렌더링

3. **스트리밍이 부드러운 이유**
   - 비동기 처리
   - UI 스레드 블로킹 없음
   - 사용자 경험 우수

## 💡 참고사항

만약 성능 문제가 발생한다면:

1. **청크 크기 조절**
   - 너무 작은 청크는 오히려 느릴 수 있음
   - 적절한 크기로 버퍼링 고려

2. **디바운싱/쓰로틀링**
   - 너무 빈번한 업데이트 방지
   - `requestAnimationFrame` 활용

3. **큰 문서 처리**
   - 가상 스크롤링 고려
   - 보이지 않는 부분은 업데이트 지연

하지만 일반적으로는 **Tiptap의 기본 방식이 이미 최적화되어 있어서** 추가 최적화가 필요 없습니다!

