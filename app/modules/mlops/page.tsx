import ModuleLayout from '@/components/shared/ModuleLayout';
import { getModuleById } from '@/modules/config';

export default function MLOpsPage() {
  const module = getModuleById('mlops');

  if (!module) {
    return <div>Module not found</div>;
  }

  return <ModuleLayout module={module} />;
}
