import Image from 'next/image';
import { ExternalLink, Globe } from 'lucide-react';
import { ShowcaseFrame } from './frame';

const SITE_URL = 'https://corp.playon.game/';

export function PlayonShowcase() {
  return (
    <ShowcaseFrame title="PlayOn Singapore Official Site · 7단계 모바일 퍼스트 반응형 & S3 무중단 다국어">
      <div className="p-4 sm:p-5 space-y-4">
        <div className="p-3 rounded-lg border flex items-center gap-2 text-xs bg-well border-well-line">
          <Globe className="w-3.5 h-3.5 opacity-60 shrink-0" />
          <span>
            <strong>AWS S3 / 번역 시트 분리:</strong> 문구 수정 시 프론트엔드 재배포 없이 즉시 반영
          </span>
        </div>

        {/* 실제 운영 중인 사이트 메인 화면 */}
        <a
          href={SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-xl border overflow-hidden bg-card border-card-line"
        >
          <div className="px-3 py-2 border-b flex items-center justify-between gap-2 font-mono text-[10px] text-muted border-card-line">
            <span className="truncate">corp.playon.game</span>
            <span className="inline-flex items-center gap-1 shrink-0 group-hover:text-accent">
              사이트 방문
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </span>
          </div>
          <Image
            src="/images/playon-main.jpg"
            alt="PlayOn 싱가포르 공식 사이트 메인 화면"
            width={1600}
            height={801}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="w-full h-auto"
          />
        </a>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] opacity-70">
          <span>✓ 7단계 브레이크포인트 인터랙션 좌표 동기화</span>
          <span>✓ Figma MCP 팀 컨벤션 코드 변환 적용</span>
        </div>
      </div>
    </ShowcaseFrame>
  );
}
