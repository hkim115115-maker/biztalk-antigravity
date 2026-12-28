# STEP 2. 백엔드 구현 계획

> **기준 문서**: `PRD_업무말투변환기.md` (7. API 명세, 8. 단계별 구현 순서 - STEP 2), `AGENTS.md`  
> **목표**: FastAPI 백엔드 서버, Upstage `solar-pro4` 연동, 4종 수신 대상별 말투 변환 API, 정적 프론트엔드 서빙 및 Swagger UI(`/docs`) 동작 완료

---

## 1. 사전 조사 결과 (Context7 기준)

- **Upstage 공식 모델명**: `solar-pro4`
  - `solar-pro3`는 지원 종료(Deprecated)되었으며, PRD 내 `solar-Pro4` 표기와 달리 API 모델 ID는 소문자 `solar-pro4`를 사용합니다.
- **LangChain 연동 방식 (`langchain-upstage`)**:
  - `ChatUpstage(model="solar-pro4")` 인스턴스를 생성해 `chat.invoke([SystemMessage(...), HumanMessage(...)])`로 호출하고 `response.content`를 반환받습니다.
  - `python-dotenv`의 `load_dotenv()`로 `.env`의 `UPSTAGE_API_KEY`를 환경 변수로 로드합니다.

---

## 2. 파일별 구현 계획

### 1) `backend/models/schemas.py`
- `TargetAudience = Literal["boss", "colleague", "client", "team"]`
- `ConvertRequest(BaseModel)`:
  - `text: str` (`min_length=1`, 앞뒤 공백만 입력된 경우 방지 검증 포함)
  - `target_audience: TargetAudience`
- `ConvertResponse(BaseModel)`:
  - `converted_text: str`
  - `target_audience: TargetAudience`
  - `original_text: str`

### 2) `backend/prompts/templates.py`
- `PROMPTS: dict[str, str]` 정의 (`boss`, `colleague`, `client`, `team` 4종)
- 변환된 메시지 본문만 깔끔하게 출력하도록 지시문을 구성합니다.

### 3) `backend/services/tone_converter.py`
- 모듈 로드 시 `load_dotenv()`로 `.env` 환경 변수 로드
- `convert_tone(text: str, target_audience: str) -> str` 구현:
  - `PROMPTS[target_audience]`를 `SystemMessage`, 원문 `text`를 `HumanMessage`로 전달
  - `ChatUpstage(model="solar-pro4").invoke([...])` 호출 후 문자열 반환

### 4) `backend/routers/convert.py`
- `POST /api/convert` 라우터 구현
- `convert_tone` 호출 결과를 `ConvertResponse`로 반환
- LLM 호출 실패 등 예외 발생 시 HTTP `500` (`detail="LLM API 호출 중 오류가 발생했습니다."`) 반환

### 5) `backend/main.py`
- `FastAPI(title="업무 말투 변환기 API")` 앱 생성
- `CORSMiddleware` 설정 (`allow_origins=["*"]`, `allow_methods=["*"]`, `allow_headers=["*"]`)
- `GET /health` → `{"status": "ok"}`
- `convert.router` 등록 (`/api/convert`)
- 정적 파일(`frontend/`) 서빙:
  - `GET /` → `frontend/index.html` 반환 (`FileResponse`)
  - `/css`, `/js` 정적 에셋 서빙 (`StaticFiles` 마운트) — `/docs`, `/openapi.json`, `/api/*`, `/health` 경로와 충돌하지 않도록 구성

---

## 3. 검증 및 문서 최신화

### 1) 로컬 실행 및 검증 (`backend/` 기준 `uvicorn main:app --port 8000`)
- `GET /health` → `200 OK` (`{"status": "ok"}`)
- `GET /docs` → Swagger UI 정상 응답 확인
- `GET /` → `frontend/index.html` 정상 서빙 확인
- `POST /api/convert` → 실제 Upstage `solar-pro4` API 호출 및 응답 확인 (유효성 오류 422 포함)

### 2) 문서 최신화
- `PRD_업무말투변환기.md`:
  - `2. 완료 체크리스트`의 백엔드 항목 체크(`[x]`)
  - `8. 단계별 구현 순서`의 `STEP 2. 백엔드 구현` 완료 체크(`[x]`) 및 `solar-pro4` 모델명 표기 정정
- `AGENTS.md`: 구현 중 변경된 실행 방식이나 구조가 있을 경우 최신화
