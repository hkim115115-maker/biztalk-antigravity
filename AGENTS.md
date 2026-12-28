# AGENTS.md — 업무 말투 변환기 (`biztalk_antigravity`)

이 파일은 `biztalk_antigravity` 프로젝트에서 Antigravity가 코드를 작성·수정·검증할 때 반드시 따라야 하는 프로젝트 개요와 작업 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: 업무 말투 변환기 (`biztalk_antigravity`)
- **목적**: 사용자가 편하게 입력한 문장을 수신 대상에 맞는 적절한 비즈니스 말투로 변환해 주는 웹 서비스 (One Day 프로젝트)
- **수신 대상 코드 (`target_audience`)**:
  - `boss`: 상사 / 임원 (격식 있고 공손한 경어체)
  - `colleague`: 타팀 동료 (정중하고 협조적인 업무 어조)
  - `client`: 고객 / 외부 (친절하고 신뢰감을 주는 서비스 어조)
  - `team`: 팀 내 동료 (간결하고 실무적인 어조)
- **핵심 참고 문서**:
  - 기획/배경: `개요서_업무말투변환기.md`
  - 구현 명세/완료 기준: `PRD_업무말투변환기.md`

---

## 2. 기술 스택 및 디렉토리 구조

### 기술 스택
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+), Tailwind CSS v4 Play CDN (`@tailwindcss/browser@4`)
- **Backend**: Python 3.11+, FastAPI, Uvicorn, Pydantic, `python-dotenv`
- **AI 연동**: `langchain`, `langchain-upstage` (Upstage Solar 모델)
- **배포**: GitHub + Vercel

### 현재 및 목표 디렉토리 구조
```text
biztalk_antigravity/
├── AGENTS.md                   # 프로젝트 규칙 및 개요 (본 파일)
├── PRD_업무말투변환기.md          # 구현 명세 및 완료 체크리스트
├── 개요서_업무말투변환기.md       # 프로젝트 개요서
├── .env                        # 환경 변수 (UPSTAGE_API_KEY 등, Git 제외)
├── .agents/                    # 프로젝트 스킬(karpathy-guidelines, frontend-design) 및 MCP 설정
├── frontend/                   # 정적 프론트엔드 (현재 초기 스캐폴딩 상태)
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js
└── backend/                    # FastAPI 백엔드 (구현 예정)
    ├── main.py                 # FastAPI 앱, CORS, 정적 파일(index.html) 라우팅
    ├── routers/convert.py      # POST /api/convert 라우터
    ├── services/tone_converter.py  # LangChain + Upstage Solar 연동
    ├── prompts/templates.py    # 수신 대상별 프롬프트 템플릿
    ├── models/schemas.py       # Pydantic 요청/응답 스키마
    └── requirements.txt
```

---

## 3. Antigravity 필수 준수 규칙

### 3-1. 범위 통제 (Scope & Simplicity)
- **PRD 범위 엄수**: `PRD_업무말투변환기.md`의 완료 체크리스트와 필수 기능(`F-01` ~ `F-06`) 구현에 집중합니다.
- **제외 기능 구현 금지**: 사용자가 명시적으로 요청하지 않는 한 로그인/회원가입, DB 연동 및 변환 이력 저장, 복잡한 에러 재시도 로직 등을 임의로 추가하지 않습니다.
- **프레임워크 임의 도입 금지**: 프론트엔드는 현재 구성(`Vanilla JS` + `Tailwind CSS v4 Play CDN`)을 유지하며, React/Vue/Vite 등 별도 빌드 도구나 프레임워크를 임의로 도입하지 않습니다.
- **Karpathy Guidelines 준수**: 요청과 직접 관련된 부분만 최소한으로 수정하고(Surgical Changes), 일회용 코드에 대한 과도한 추상화나 불필요한 설정 옵션을 만들지 않습니다.

### 3-2. 조사 우선 및 버그 대응 원칙 (PRD 원칙)
- **조사 먼저, 구현 나중**: `langchain-upstage` 패키지, Upstage Solar 모델명(문서 내 `Solar-Pro3` / `Solar-Pro4` 표기가 혼재되어 있으므로 실제 사용 가능 모델 확인 필요), Vercel 배포 설정 등 외부 연동 코드를 작성하기 전에 최신 공식 문서(또는 Context7)를 먼저 확인합니다.
- **버그는 분석 먼저, 수정 나중**: 오류 발생 시 임의로 코드를 수정하지 말고, 원인을 먼저 분석·설명한 뒤 수정합니다.

### 3-3. API 및 구현 규약
- **엔드포인트**:
  - `GET /health` → `{"status": "ok"}`
  - `POST /api/convert` → 요청 `{"text": str, "target_audience": "boss"|"colleague"|"client"|"team"}` / 응답 `{"converted_text": str, "target_audience": str, "original_text": str}`
- **백엔드 기본 요건**:
  - CORS 미들웨어 설정
  - FastAPI에서 `frontend/index.html` 정적 페이지 서빙 지원
  - `/docs` (Swagger UI) 정상 동작 유지
- **UI 작업 시**: `.agents/skills/frontend-design/SKILL.md`의 원칙을 참고하되, One Day 프로젝트 범위 내에서 명료하고 사용하기 쉬운 UI를 우선합니다.

### 3-4. 보안 및 환경 관리
- **`.env` 접근 금지**: `.env` 파일의 내용을 읽거나, 터미널/응답에 출력하거나, Git에 커밋하지 않습니다.
- **`.gitignore` 필수 유지**: `.env`, `.venv/`, `__pycache__/`, `*.pyc`, `node_modules/` 등이 버전 관리에서 제외되도록 확인합니다.
- **가상환경 사용**: 백엔드 패키지는 `.venv` 가상환경에 설치하고 `backend/requirements.txt`에 버전을 명시해 관리합니다.

### 3-5. 소통 및 검증
- 모든 응답과 주석·문서는 한국어로 명확하고 간결하게 작성합니다.
- 코드 변경 후에는 가능한 범위에서 서버 기동(`uvicorn main:app`), 엔드포인트 호출, 브라우저 동작 등 검증 가능한 기준으로 확인한 결과만 보고합니다.
