import ModuleLayout from '@/components/shared/ModuleLayout';
import { getModuleById } from '@/modules/config';

export default function NLPPage() {
  const module = getModuleById('nlp');

  if (!module) {
    return <div>Module not found</div>;
  }

  return <ModuleLayout module={module} />;
}
