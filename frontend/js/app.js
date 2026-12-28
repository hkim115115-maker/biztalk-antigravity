// 동일 출처(FastAPI 정적 서빙)에서는 상대 경로를 사용하고,
// 로컬 파일(file://)로 직접 열었을 때만 로컬 백엔드 주소로 연결합니다.
const API_BASE =
  window.location.protocol === "file:" ? "http://localhost:8000" : "";

document.addEventListener("DOMContentLoaded", () => {
  const targetButtons = document.querySelectorAll(".target-btn");
  const inputTextEl = document.getElementById("inputText");
  const charCountEl = document.getElementById("charCount");
  const errorMessageEl = document.getElementById("errorMessage");
  const convertBtn = document.getElementById("convertBtn");
  const convertBtnText = document.getElementById("convertBtnText");
  const loadingSpinner = document.getElementById("loadingSpinner");
  const outputTextEl = document.getElementById("outputText");
  const copyBtn = document.getElementById("copyBtn");

  let selectedTarget = "";
  let copyFeedbackTimer = null;

  function showError(message) {
    errorMessageEl.textContent = message;
    errorMessageEl.classList.remove("hidden");
  }

  function clearError() {
    errorMessageEl.textContent = "";
    errorMessageEl.classList.add("hidden");
  }

  function setLoading(isLoading) {
    convertBtn.disabled = isLoading;
    loadingSpinner.classList.toggle("hidden", !isLoading);
    convertBtnText.textContent = isLoading ? "변환 중..." : "변환하기";
  }

  // 수신 대상 단일 선택 토글
  targetButtons.forEach((button) => {
    button.addEventListener("click", () => {
      targetButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      selectedTarget = button.dataset.target || "";
      clearError();
    });
  });

  // 입력 글자 수 실시간 표시
  inputTextEl.addEventListener("input", () => {
    charCountEl.textContent = `${inputTextEl.value.length}자`;
    if (!errorMessageEl.classList.contains("hidden")) {
      clearError();
    }
  });

  // 말투 변환 요청
  convertBtn.addEventListener("click", async () => {
    const text = inputTextEl.value.trim();

    if (!selectedTarget) {
      showError("받는 사람을 먼저 선택해 주세요.");
      targetButtons[0]?.focus();
      return;
    }

    if (!text) {
      showError("변환할 내용을 입력해 주세요.");
      inputTextEl.focus();
      return;
    }

    clearError();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/api/convert`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          target_audience: selectedTarget,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const detail =
          typeof data.detail === "string"
            ? data.detail
            : "요청을 처리하지 못했습니다. 입력 내용을 확인해 주세요.";
        showError(detail);
        return;
      }

      outputTextEl.value = data.converted_text || "";
      copyBtn.disabled = !outputTextEl.value;
    } catch (error) {
      showError("서버와 연결할 수 없습니다. 백엔드 실행 상태를 확인해 주세요.");
    } finally {
      setLoading(false);
    }
  });

  // 변환 결과 클립보드 복사
  copyBtn.addEventListener("click", async () => {
    const textToCopy = outputTextEl.value;
    if (!textToCopy) {
      return;
    }

    try {
      await navigator.clipboard.writeText(textToCopy);
      copyBtn.textContent = "복사됨";
      if (copyFeedbackTimer) {
        clearTimeout(copyFeedbackTimer);
      }
      copyFeedbackTimer = setTimeout(() => {
        copyBtn.textContent = "복사하기";
      }, 2000);
    } catch (error) {
      showError("클립보드 복사에 실패했습니다. 결과 텍스트를 직접 복사해 주세요.");
    }
  });
});
