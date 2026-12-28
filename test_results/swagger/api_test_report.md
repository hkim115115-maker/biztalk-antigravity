# Swagger UI API 자동 테스트 결과 보고서

- **테스트 일시**: 2026-12-28 15:46 (KST)
- **테스트 대상**: `http://localhost:8000/docs` (업무 말투 변환기 API v0.1.0, OAS 3.1)
- **테스트 도구**: Playwright (Chromium)
- **종합 결과**: **PASS (2 / 2 성공)**

---

## 1. 테스트 요약

| 번호 | 엔드포인트 | 메서드 | 요청 내용 | 응답 코드 | 결과 |
|---:|---|---|---|---|---|
| 1 | `/health` | `GET` | 파라미터 없음 | `200 OK` | PASS |
| 2 | `/api/convert` | `POST` | `{"text": "내일까지 보고서 제출 어려울 것 같음", "target_audience": "boss"}` | `200 OK` | PASS |

---

## 2. 상세 테스트 결과

### 2-1. `GET /health`

- **Request URL**: `http://localhost:8000/health`
- **Status Code**: `200`
- **Response Headers**:
  - `content-type`: `application/json`
  - `server`: `uvicorn`
- **Response Body**:
  ```json
  {
    "status": "ok"
  }
  ```
- **화면 캡처**:

![GET /health 테스트 결과](./get_health_test-2026-12-28T06-46-22-908Z.png)

---

### 2-2. `POST /api/convert`

- **Request URL**: `http://localhost:8000/api/convert`
- **Request Body**:
  ```json
  {
    "text": "내일까지 보고서 제출 어려울 것 같음",
    "target_audience": "boss"
  }
  ```
- **Status Code**: `200`
- **Response Headers**:
  - `access-control-allow-origin`: `*`
  - `content-type`: `application/json`
  - `server`: `uvicorn`
- **Response Body**:
  ```json
  {
    "converted_text": "죄송합니다. 금일 보고서 작성에 예상보다 시간이 더 소요되어, 내일까지 제출이 어려울 것 같습니다. 정확한 완료 가능 시점을 파악한 후 별도로 다시 보고드리겠습니다.",
    "target_audience": "boss",
    "original_text": "내일까지 보고서 제출 어려울 것 같음"
  }
  ```
- **화면 캡처**:

![POST /api/convert 테스트 결과](./post_convert_test-2026-12-28T06-47-02-531Z.png)
