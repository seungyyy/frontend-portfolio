/** @type {import('@commitlint/types').UserConfig} */
const config = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat', // 새로운 기능 추가
        'fix', // 버그 수정
        'docs', // 문서 수정
        'style', // 코드 스타일 변경 (포매팅, 세미콜론 누락 등)
        'design', // 사용자 UI 디자인 변경 (CSS 등)
        'test', // 테스트 코드, 리팩토링 (Test Code)
        'refactor', // 리팩토링 (Production Code)
        'build', // 빌드 파일 수정
        'ci', // CI 설정 파일 수정
        'perf', // 성능 개선
        'chore', // 자잘한 수정이나 빌드 업데이트
        'rename', // 파일 혹은 폴더명 수정만 한 경우
        'remove', // 파일 삭제만 한 경우
      ],
    ],
    // 스코프 사용 금지: feat(header): ... 형태 불가
    'scope-empty': [2, 'always'],
    // 한국어/영어 모두 허용하므로 대소문자 규칙 비활성화
    'subject-case': [0],
    'subject-full-stop': [2, 'never', '.'],
    'header-max-length': [2, 'always', 72],
  },
};

export default config;
