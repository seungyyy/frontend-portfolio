import type { ProjectId } from '@/consts/data';
import { TokenAdminShowcase } from './token-admin';
import { DeveloperConsoleShowcase } from './developer-console';
import { DxArchitectureShowcase } from './dx-architecture';
import { SsoShowcase } from './sso';
import { PlayonShowcase } from './playon';

const SHOWCASES: Record<ProjectId, () => React.JSX.Element> = {
  'project-token': TokenAdminShowcase,
  'project-form': DeveloperConsoleShowcase,
  'project-dx': DxArchitectureShowcase,
  'project-sso': SsoShowcase,
  'project-playon': PlayonShowcase
};

export function ProjectShowcase({ id }: { id: ProjectId }) {
  const Showcase = SHOWCASES[id];
  return <Showcase />;
}
