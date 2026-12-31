# biteme-ui

바잇미 사내 웹툴·보고 화면 공통 디자인 가이드(바잇미형 v4)를 Claude Code 스킬로 묶은 레포예요.
공통 규칙 하나와 용도별 가이드 네 개(인사이트 보고서, 1/2안 결정, 대시보드, 프로덕트 툴)로 되어 있어요.
"사내 툴 화면 만들어줘", "대시보드 UI", "바잇미형으로" 같은 요청에 Claude가 이 규칙대로 화면을 만들어요.

- 눈으로 보는 가이드: https://claude.ai/artifact/5enBZCwTHzndQ8QpHKKviU
- 규칙 원문: `plugins/biteme-ui/skills/biteme-ui/SKILL.md`
- 색·크기 값: `plugins/biteme-ui/skills/biteme-ui/tokens.css`
- 숫자 표기: `plugins/biteme-ui/skills/biteme-ui/format.js`
- 용도별 가이드: `plugins/biteme-ui/skills/biteme-ui/purposes/` (report 인사이트 보고서 · decision 1/2안 결정 · dashboard 대시보드 · product 작업 툴)

## 설치 (처음 한 번)

GitHub 로그인은 필요 없어요. PC에 Git만 있으면 돼요. Claude Code 안에서 한 줄씩:

```
/plugin marketplace add https://github.com/biteme-official/biteme-ui.git
/plugin install biteme-ui@biteme-tools
```

설치 후 Claude Code를 껐다 켜면 적용돼요.

## 업데이트

터미널에서 두 줄 모두 실행한 뒤 Claude Code를 껐다 켜요. 첫 줄만 하면 설치된 스킬은 그대로예요.

```
claude plugin marketplace update biteme-tools
claude plugin update biteme-ui@biteme-tools
```

`/plugin` → Marketplaces → biteme-tools → Enable auto-update 를 켜면 자동으로 받아요.

## 적용 규칙

- **새로 만드는 툴**: 처음부터 바잇미형. `tokens.css`를 전역 CSS 맨 위에, 숫자는 `format.js`로.
- **기존 툴**: 담당자 확인 후 적용. 한 번에 다 바꾸지 말고 색 → 표 → 버튼·배지 순서로, 화면 하나씩.
- **규칙에 안 맞는 게 필요할 때**: 툴 안에서 임의로 만들지 말고 가이드 페이지에 댓글(또는 이 레포에 PR).
- 색은 행동(주황)·상태(초록·파랑·노랑·빨강·회색)·사업부에만. 채널·카테고리는 회색 + 이름.

## 의견 보내기 (댓글)

GitHub를 쓰지 않아도 돼요. 가이드 페이지(https://claude.ai/artifact/5enBZCwTHzndQ8QpHKKviU)에서 해당 부분에 댓글을 남기면,
전략기획팀이 모아서 규칙 수정안으로 정리하고 반영할 건 아래 PR로 올려요. 반영 여부와 이유는 댓글에 답해요.

## 직접 고칠 때 (PR)

1. 브랜치를 만들어 `SKILL.md` / `purposes/*.md` / `tokens.css` / `format.js`를 고쳐요.
2. PR 양식(무엇을·왜·캡처)을 채워 올려요.
3. 관리자가 승인·머지하면 팀원은 업데이트 명령으로 받아요.

`main`에 직접 올리지 말고 PR로만 바꿔요. 규칙이 바뀌면 `SKILL.md` 마지막 "결정 기록"에 한 줄 남겨요.
