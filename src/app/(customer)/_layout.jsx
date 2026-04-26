import { ProtectedStack } from '../../components/navigation/AuthGate';

export default function CustomerLayout() {
  return <ProtectedStack role="customer" />;
}
