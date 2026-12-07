import PortalErrorBoundary from './components/PortalErrorBoundary';
import { PortalProvider } from './context/PortalProvider';
import PortalLayout from './layout/PortalLayout';

export default function App() {
  return (
    <PortalErrorBoundary>
      <PortalProvider>
        <PortalLayout />
      </PortalProvider>
    </PortalErrorBoundary>
  );
}