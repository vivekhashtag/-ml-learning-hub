import ModuleLayout from '@/components/shared/ModuleLayout';
import { getModuleById } from '@/modules/config';

export default function ReinforcementLearningPage() {
  const module = getModuleById('reinforcement-learning');

  if (!module) {
    return <div>Module not found</div>;
  }

  return <ModuleLayout module={module} />;
}
