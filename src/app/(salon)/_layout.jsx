import { ProtectedStack } from '../../components/navigation/AuthGate';

export default function SalonLayout() {
  return <ProtectedStack role="salon_owner" />;
}
