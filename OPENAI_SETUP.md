# OpenAI 커스텀 AI 설정 가이드

## 📋 개요

이 프로젝트는 Tiptap Cloud API 대신 **OpenAI GPT-4**를 직접 호출하여 AI 기능을 사용합니다.

## 🔧 설정 방법

### 1. 환경 변수 파일 생성

프로젝트 루트에 `.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
# OpenAI API 설정
VITE_OPENAI_API_KEY=sk-your-openai-api-key-here
VITE_OPENAI_MODEL=gpt-4o

# 기존 Tiptap 설정 (사용하지 않지만 에러 방지를 위해 빈 값으로 설정)
VITE_TIPTAP_AI_APP_ID=
VITE_TIPTAP_AI_TOKEN=
VITE_TIPTAP_COLLAB_APP_ID=
VITE_TIPTAP_COLLAB_TOKEN=
VITE_TIPTAP_COLLAB_DOC_PREFIX=
```

### 2. OpenAI API 키 발급

1. [OpenAI Platform](https://platform.openai.com/)에 접속
2. 계정 생성 또는 로그인
3. [API Keys](https://platform.openai.com/api-keys) 페이지로 이동
4. "Create new secret key" 클릭
5. 생성된 API 키를 복사하여 `.env` 파일의 `VITE_OPENAI_API_KEY`에 붙여넣기

### 3. 모델 선택

`VITE_OPENAI_MODEL` 환경 변수로 사용할 모델을 선택할 수 있습니다:

- `gpt-4o` (권장) - GPT-4보다 저렴하고 빠르며 성능이 좋음
- `gpt-4` - 가장 강력하지만 비용이 높음
- `gpt-4-turbo` - GPT-4의 개선 버전
- `gpt-3.5-turbo` - 저렴하지만 성능이 낮음

### 4. 개발 서버 재시작

환경 변수를 변경한 후에는 개발 서버를 재시작해야 합니다:

```bash
# 개발 서버 중지 (Ctrl+C)
# 그 다음 다시 시작
npm run dev
```

## 🎯 동작 방식

### 호출 흐름

```
사용자가 "Continue writing" 선택
  ↓
use-slash-dropdown-menu.ts: continue_writing.action()
  ↓
editor.chain().aiTextPrompt({ stream: true, ... })
  ↓
Tiptap AI Extension 내부
  ↓
Ai.configure()에서 설정한 aiStreamResolver 호출
  ↓
openai-resolver.ts: openAiStreamResolver()
  ↓
OpenAI API 호출 (https://api.openai.com/v1/chat/completions)
  ↓
스트리밍 응답을 받아서 에디터에 실시간으로 표시
```

### 주요 파일

1. **`src/lib/openai-resolver.ts`**
   - OpenAI API를 호출하는 커스텀 resolver 함수
   - `openAiStreamResolver`: 스트리밍 응답 처리
   - `openAiCompletionResolver`: 일반 응답 처리

2. **`src/components/tiptap-templates/notion-like/notion-like-editor.tsx`**
   - `Ai.configure()`에서 커스텀 resolver 설정
   - `aiStreamResolver`와 `aiCompletionResolver` 옵션 사용

3. **`src/components/tiptap-ui/slash-dropdown-menu/use-slash-dropdown-menu.ts`**
   - `continue_writing` 기능 구현
   - `aiTextPrompt` command 호출

## 🧪 테스트 방법

1. 환경 변수 설정 확인
2. 개발 서버 실행 (`npm run dev`)
3. 에디터에서 텍스트 입력
4. `/` 키를 눌러 슬래시 메뉴 열기
5. "Continue writing" 선택
6. AI가 텍스트를 이어서 작성하는지 확인

## ⚠️ 주의사항

1. **API 키 보안**
   - `.env` 파일은 절대 Git에 커밋하지 마세요 (이미 `.gitignore`에 포함됨)
   - 프로덕션 환경에서는 서버 사이드에서 API 키를 관리하세요

2. **비용 관리**
   - OpenAI API는 사용량에 따라 비용이 발생합니다
   - [OpenAI Usage](https://platform.openai.com/usage)에서 사용량을 확인하세요
   - 필요시 [Usage Limits](https://platform.openai.com/account/limits)에서 제한을 설정하세요

3. **에러 처리**
   - API 키가 없거나 잘못된 경우 콘솔에 에러가 표시됩니다
   - 네트워크 오류 시 자동으로 재시도하지 않으므로, 필요시 구현하세요

## 🔍 문제 해결

### "VITE_OPENAI_API_KEY 환경 변수가 설정되지 않았습니다" 에러

- `.env` 파일이 프로젝트 루트에 있는지 확인
- 환경 변수 이름이 정확한지 확인 (`VITE_` 접두사 필수)
- 개발 서버를 재시작했는지 확인

### API 호출이 실패하는 경우

- OpenAI API 키가 유효한지 확인
- API 키에 충분한 크레딧이 있는지 확인
- 네트워크 연결 상태 확인
- 브라우저 콘솔에서 상세 에러 메시지 확인

### 스트리밍이 작동하지 않는 경우

- `stream: true` 옵션이 설정되어 있는지 확인
- `aiStreamResolver`가 올바르게 설정되어 있는지 확인
- 브라우저가 ReadableStream을 지원하는지 확인 (최신 브라우저 필요)

