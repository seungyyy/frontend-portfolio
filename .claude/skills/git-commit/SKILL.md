---
name: git-commit
description: 이 프로젝트의 커밋 메시지 컨벤션. git commit 메시지를 작성하거나 커밋을 만들기 전에 반드시 읽는다.
---

# 커밋 메시지 컨벤션

commitlint + husky(`commit-msg` 훅)로 자동 검사된다. 규칙 원본은 `commitlint.config.mjs`.

## 형식

```
<type>: <제목>

<본문 (선택)>

<꼬리말 (선택)>
```

- **스코프 사용 금지**: `feat(header): ...` ❌ → `feat: ...` ✅
- `type`은 소문자, 콜론 뒤 한 칸 띄움

## Type

| type | 설명 |
| --- | --- |
| `feat` | 새로운 기능 추가 |
| `fix` | 버그 수정 |
| `docs` | 문서 수정 |
| `style` | 코드 스타일 변경 (코드 포매팅, 세미콜론 누락 등) |
| `design` | 사용자 UI 디자인 변경 (CSS 등) |
| `test` | 테스트 코드, 리팩토링 (Test Code) |
| `refactor` | 리팩토링 (Production Code) |
| `build` | 빌드 파일 수정 |
| `ci` | CI 설정 파일 수정 |
| `perf` | 성능 개선 |
| `chore` | 자잘한 수정이나 빌드 업데이트 |
| `rename` | 파일 혹은 폴더명을 수정만 한 경우 |
| `remove` | 파일을 삭제만 한 경우 |

### 헷갈리는 경우

- **style vs design**: 동작·화면 변화 없는 코드 포매팅은 `style`, 사용자에게 보이는 UI 변경은 `design`
- **refactor vs test**: 프로덕션 코드 구조 개선은 `refactor`, 테스트 코드 추가/수정은 `test`
- **build vs chore**: 빌드 설정·의존성 변경은 `build`, 그 외 잡무는 `chore`
- **rename / remove**: 이름 변경·삭제 *만* 한 경우. 내용 수정이 섞이면 그 성격의 type 사용

## 제목

- 한국어, 영어 모두 허용
- 72자 이내, 끝에 마침표 없음
- 한국어는 명사형으로 끝냄 ("헤더 추가"), 영어는 명령형 현재시제 ("add header")

## 본문 (선택)

- 제목과 한 줄 띄움
- 무엇을, 왜 바꿨는지 작성 (어떻게는 코드가 설명)

## 꼬리말 (선택)

- 이슈 번호 연결 허용: `Closes #12`, `Refs #34`
- 제목 끝에 `(#12)` 붙이는 것도 허용

## 예시

```
feat: 프로젝트 카드 컴포넌트 추가
```

```
fix: 모바일에서 네비게이션 메뉴가 닫히지 않는 문제 수정

메뉴 링크 클릭 시 상태가 초기화되지 않아 오버레이가 남아 있었음

Closes #12
```

```
design: update hero section spacing
```

나쁜 예:

- `feat(nav): 메뉴 추가` (스코프 사용)
- `Feat: 메뉴 추가` (type 대문자)
- `update: 메뉴 추가` (없는 type)
- `fix: 버그 수정.` (마침표)

## Claude 작업 지침

- 사용자가 요청할 때만 커밋한다.
- 성격이 다른 변경(예: `feat` + `design`)이 섞이면 커밋을 나누는 것을 제안한다.
- 커밋이 commitlint에 막히면 `--no-verify`로 우회하지 말고 메시지를 고친다.
