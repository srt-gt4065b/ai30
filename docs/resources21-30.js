"use strict";
function courseResource(n) {
  const references = {
    21: ["C4ZnTCi50bc", "Realtime Database에서 점수 순으로 읽기", "The Amazing Codeverse · 영어 · 숫자 필드를 기준으로 정렬하고 읽어 올 개수를 제한하는 과정을 보세요. 상위 점수를 어느 쪽에서 잘라야 할까요?"],
    22: ["WbaCQ5ZnHwI", "서버에서 Gemini에 질문 보내기", "Firebase · 영어 · 이 예시에서는 Firestore 기록이 서버 함수를 깨웁니다. AI를 호출하는 코드가 어디에서 실행되는지 찾아보세요."],
    23: ["oVtlp72f9NQ", "근거 자료를 찾아 AI 답변에 넣는 과정", "Google Cloud Tech · 영어 · 1분 6초부터 자료가 답변의 입력으로 들어가는 흐름을 보세요. 퀴즈 도우미라면 어떤 해설을 건네야 할까요?", 66],
    24: ["7E-qdsVEoB8", "에이전트의 도구 호출 따라가기", "OpenAI · 영어 · 도구를 호출해 일을 처리하는 시연입니다. 학습 기록을 조회하는 우리 실습과 연결해 모델의 요청과 실행 결과를 구별해 보세요."],
    25: ["V3pkC1hE-as", "HTML 링크로 다른 페이지 연결하기", "생활코딩 · 한국어 · 링크에 보이는 글자와 실제 도착 주소를 따로 살펴보세요. 포털의 퀴즈 버튼이라면 각각 어떤 값이 필요할까요?"],
    26: ["rBJnWMD0Pho", "Claude Code로 만들고 Chrome에서 시험하기", "Anthropic · 영어 · 브라우저에서 작업하는 세 가지 사례 중 Claude Code로 만든 결과를 Chrome에서 시험하는 장면을 보세요."],
    27: ["CQywdSdi5iA", "MCP로 도구와 데이터를 연결하는 원리", "Anthropic · 영어 · 35초부터 3분 13초까지 핵심 구성 요소를 소개합니다. 연습 기록을 제공하는 도구는 어느 쪽에 놓일까요?", 35],
    28: ["fOxC44g8vig", "Agent Skills는 어떻게 작동할까요?", "Anthropic · 영어 · 30초부터 스킬이 작동하는 방식을 보고, 1분 42초부터 MCP 서버와 역할을 비교해 보세요.", 30],
    29: ["C9kJwxhdw9A", "Supabase에서 외래 키로 두 표 연결하기", "Supabase · 영어 · 2분 8초부터 표 사이의 관계를 다룹니다. 응시 기록이 어느 참가자를 가리키는지 고유 번호로 따라가 보세요.", 128],
    30: ["pyTUvccfCpc", "배포 전에 Firebase 규칙 시험하기", "Firebase · 영어 · 운영 환경에 반영하기 전 에뮬레이터에서 변경 사항을 시험하는 예시입니다. 새 참가자의 권한을 확인할 시험 한 가지를 골라 보세요."]
  };
  return resource(...references[n]);
}
