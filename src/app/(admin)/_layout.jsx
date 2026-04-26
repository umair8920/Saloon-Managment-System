import { ProtectedStack } from '../../components/navigation/AuthGate';

export default function AdminLayout() {
  return <ProtectedStack role="admin" />;
}
