import ModuleLayout from '@/components/shared/ModuleLayout';
import { getModuleById } from '@/modules/config';

export default function TimeSeriesPage() {
  const module = getModuleById('time-series');

  if (!module) {
    return <div>Module not found</div>;
  }

  return <ModuleLayout module={module} />;
}
