# Vite + React 프로젝트

이 프로젝트는 더 빠른 개발 및 빌드 성능을 위해 Create React App에서 [Vite](https://vitejs.dev/)로 마이그레이션되었습니다.
tiptap 에디터 도입을 위해 typescript를 추가하였습니다. (기존 소스는 .js 파일을 유지했습니다.)

## 사용 가능한 스크립트

프로젝트 디렉토리에서 다음 명령어를 실행할 수 있습니다:

### `npm run dev`

개발 모드로 앱을 실행합니다.\
브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인할 수 있습니다.

변경사항이 있을 때마다 초고속 Hot Module Replacement (HMR)로 페이지가 새로고침됩니다.\
콘솔에서 lint 오류도 확인할 수 있습니다.

### `npm run build`

프로덕션용으로 앱을 `build` 폴더에 빌드합니다.\
React를 프로덕션 모드로 올바르게 번들링하고 최상의 성능을 위해 최적화합니다.

빌드는 최소화되며 파일명에 해시가 포함됩니다.\
이제 앱을 배포할 준비가 완료되었습니다!

### `npm run preview`

프로덕션 빌드를 로컬에서 미리 봅니다.\
`build` 폴더의 빌드된 앱을 서빙하여 프로덕션 버전을 테스트할 수 있습니다.

### `npm test`

Vitest를 사용하여 테스트 러너를 실행합니다.\
테스트에 대한 자세한 정보는 [Vitest 문서](https://vitest.dev/)를 참고하세요.

## 환경 변수

Vite는 다른 환경 변수 명명 규칙을 사용합니다:

- `REACT_APP_` 대신 `VITE_` 접두사를 사용하세요
- 예시: `VITE_API_URL=http://localhost:8080`
- 코드에서 접근: `import.meta.env.VITE_API_URL`

루트 디렉토리에 `.env` 파일을 생성하세요:
```env
VITE_CORE_URL=http://localhost:8080
VITE_AI_URL=http://localhost:8081
```

## 프로젝트 구조

```
src/
├── api/              # API 관련 함수들
├── assets/           # 정적 파일들 (이미지, 폰트 등)
├── component/        # 재사용 가능한 컴포넌트들
├── context/          # React Context 관련
├── hooks/            # 커스텀 훅들
├── layout/           # 레이아웃 컴포넌트들
├── pages/            # 페이지 컴포넌트들
├── redux/            # Redux 상태 관리
├── route/            # 라우팅 관련
└── utils/            # 유틸리티 함수들
```

## 주요 기능

- ⚡️ **Vite**: 초고속 HMR 및 빌드 시간
- ⚛️ **React 19**: 최신 React 기능
- 🔄 **Redux Toolkit**: 상태 관리
- 🎨 **Material-UI**: UI 컴포넌트 라이브러리
- 📝 **TipTap**: 리치 텍스트 에디터
- 📊 **RealGrid**: 데이터 그리드 컴포넌트
- 🎯 **TypeScript 지원**: 더 나은 개발 경험

## 개발 환경

### 사전 요구사항

- Node.js 16+ 
- npm 또는 yarn

### 설정

1. 저장소를 클론합니다
2. 의존성을 설치합니다: `npm install`
3. 필요한 환경 변수로 `.env` 파일을 생성합니다
4. 개발 서버를 시작합니다: `npm run dev`

### 디버깅

VS Code의 내장 디버거를 사용하세요:
1. `F5`를 누르거나 실행 및 디버그로 이동
2. "Launch Vite Dev Server & Debug"를 선택
3. 개발 서버가 자동으로 시작되고 Chrome이 디버그 모드로 열립니다

## 빌드 및 배포

### 프로덕션 빌드

```bash
npm run build
```

### 프로덕션 빌드 미리보기

```bash
npm run preview
```

## 더 알아보기

- [Vite 문서](https://vitejs.dev/)
- [React 문서](https://reactjs.org/)
- [Redux Toolkit 문서](https://redux-toolkit.js.org/)
- [Material-UI 문서](https://mui.com/)
- [TipTap 문서](https://tiptap.dev/)

## 문제 해결

### 일반적인 문제들

1. **환경 변수가 작동하지 않음**: `VITE_` 접두사를 사용하고 개발 서버를 재시작하세요
2. **Import 오류**: 파일 확장자와 경로를 확인하세요. Vite는 CRA보다 더 엄격합니다
3. **빌드 실패**: Node.js/브라우저 호환성 문제를 확인하세요
