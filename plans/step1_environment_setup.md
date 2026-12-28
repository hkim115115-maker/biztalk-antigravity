# STEP 1. 환경 준비 계획

> **기준 문서**: `PRD_업무말투변환기.md` (8. 단계별 구현 순서 - STEP 1), `AGENTS.md`  
> **목표**: 백엔드 개발 및 실행을 위한 디렉토리 구조, Git 제외 설정(`.gitignore`), Python 가상환경(`.venv`), 최신 의존성(`backend/requirements.txt`) 준비 완료

---

## 1. 사전 확인 현황

- **Python**: `3.12.10` 설치 확인 (요구사항 3.11+ 충족)
- **가상환경 도구**: `uv` 명령어 미설치 → 표준 `python -m venv .venv` 사용
- **`.gitignore`**: 현재 `.env` 1줄만 등록되어 있음
- **`.env`**: 프로젝트 루트에 이미 존재 (보안 규칙상 열람·출력·커밋 금지)
- **Context7 조사**: `fastapi`, `uvicorn`, `langchain`, `langchain-upstage` 설치 방식 확인 완료

---

## 2. 세부 실행 단계

### 1) Git 저장소 상태 확인
- 로컬 Git 원격 저장소(`git remote -v`) 연결 여부를 확인하고, GitHub 레포지토리 미연결 시 안내합니다.

### 2) `.gitignore` 보완
- 기존 `.env` 항목을 유지하고 아래 항목을 추가합니다.
  - `.venv/`
  - `__pycache__/`
  - `*.pyc`
  - `.DS_Store`
  - `node_modules/`

### 3) `backend/` 디렉토리 구조 생성
- 아래 패키지 폴더 및 초기화 파일(`__init__.py`)을 생성합니다.
  - `backend/models/__init__.py`
  - `backend/prompts/__init__.py`
  - `backend/routers/__init__.py`
  - `backend/services/__init__.py`

### 4) 가상환경(`.venv`) 생성 및 의존성 설치
- 프로젝트 루트에 가상환경을 생성합니다: `python -m venv .venv`
- 가상환경 내 `pip`로 아래 6개 핵심 패키지의 최신 버전을 설치합니다. (PyPI 조회 기준 최신 버전)
  - `fastapi` (`0.168.5`)
  - `uvicorn` (`0.58.0`)
  - `langchain` (`1.7.1`)
  - `langchain-upstage` (`0.7.7`)
  - `python-dotenv` (`1.2.4`)
  - `pydantic` (`2.14.4`)

### 5) `backend/requirements.txt` 작성
- `.venv`에 의존성 호환성 확인 후 실제로 설치된 최신 패키지 버전을 `backend/requirements.txt`에 명시합니다.

### 6) 검증 및 문서 최신화
- **검증**: `.venv` 파이썬으로 핵심 패키지(`fastapi`, `uvicorn`, `langchain`, `langchain_upstage`, `dotenv`, `pydantic`) import 및 버전 확인
- **문서 업데이트**:
  - `PRD_업무말투변환기.md`:
    - `2. 완료 체크리스트`의 `.env` / `.gitignore` 관련 항목 체크(`[x]`)
    - `8. 단계별 구현 순서`의 `STEP 1. 환경 준비` 완료 체크(`[x]`)
  - `AGENTS.md`: 변경 사항 발생 시 최신화 (`python -m venv .venv` 등)

---

## 3. 주의 및 확인 사항

- `.env` 파일은 절대 읽거나 터미널/응답에 출력하지 않습니다.
- 패키지 설치(`pip install`)는 글로벌 지침에 따라 아래 계획 승인 후 실행합니다.
