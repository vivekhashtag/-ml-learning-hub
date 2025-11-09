import ModuleLayout from '@/components/shared/ModuleLayout';
import { getModuleById } from '@/modules/config';

export default function ComputerVisionPage() {
  const module = getModuleById('computer-vision');

  if (!module) {
    return <div>Module not found</div>;
  }

  return <ModuleLayout module={module} />;
}
