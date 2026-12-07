// 서버에서는 실행되는 스크립트로, 클라이언트 렌더에서는 비활성 스크립트로 출력해
// React의 <script> 경고를 피한다 (next docs: preventing-flash-before-hydration)
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
