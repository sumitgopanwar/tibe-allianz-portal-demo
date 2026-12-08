import React from 'react';
import PortalErrorBoundary from './components/PortalErrorBoundary';
import { PortalProvider } from './context/PortalProvider';
import { usePortal } from './context/PortalContext';
import AuthGate from './components/AuthGate';
import PortalLayout from './layout/PortalLayout';

// HRMS Sub-Tabs (8)
import AttendanceTab from './modules/hrms/AttendanceTab';
import TimesheetTab from './modules/hrms/TimesheetTab';
import OnboardingTab from './modules/hrms/OnboardingTab';
import PayrollTab from './modules/hrms/PayrollTab';
import ClientVisitsTab from './modules/hrms/ClientVisitsTab';
import EventsTab from './modules/hrms/EventsTab';
import ExpensesLeavesTab from './modules/hrms/ExpensesLeavesTab';
import LoanTab from './modules/hrms/LoansTab';
import InsightsDashboardTab from './modules/hrms/InsightsDashboardTab';
// CRM Sub-Tabs (4)
import PipelineTab from './modules/crm/PipelineTab';
import ProjectsTab from './modules/crm/ProjectsTab';
import EstimatesTab from './modules/crm/EstimatesTab';
import TicketsTab from './modules/crm/TicketsTab';
import PreSalesTab from './modules/crm/PreSalesTab';

// Accounts Sub-Tabs (3)
import InvoicesTab from './modules/accounts/InvoicesTab';
import AccountExpensesTab from './modules/accounts/AccountExpensesTab';
import ComplianceTab from './modules/accounts/ComplianceTab';

function WorkspaceRouter() {
  const { activeSuite, subTab } = usePortal();

  const renderActiveView = () => {
    if (activeSuite === 'hrms') {
      switch (subTab) {
        case 'insights': return <InsightsDashboardTab />;
        case 'attendance': return <AttendanceTab />;
        case 'timesheet': return <TimesheetTab />;
        case 'onboarding': return <OnboardingTab />;
        case 'payroll': return <PayrollTab />;
        case 'clientVisits': return <ClientVisitsTab />;
        case 'events': return <EventsTab />;
        case 'ess': return <ExpensesLeavesTab />;
        case 'loans': return <LoansTab />;
        default: return <AttendanceTab />;
      }
    }
    if (activeSuite === 'crm') {
  switch (subTab) {
    case 'pipeline': return <PipelineTab />;
    case 'presales': return <PreSalesTab />;
    case 'projects': return <ProjectsTab />;
    case 'estimates': return <EstimatesTab />;
    case 'tickets': return <TicketsTab />;
    default: return <PipelineTab />;
  }
}
    switch (subTab) {
      case 'invoices': return <InvoicesTab />;
      case 'expenses': return <AccountExpensesTab />;
      case 'compliance': return <ComplianceTab />;
      default: return <InvoicesTab />;
    }
  };

  return <PortalLayout>{renderActiveView()}</PortalLayout>;
}

export default function App() {
  return (
    <PortalErrorBoundary>
      <PortalProvider>
        <AuthGate>
          <WorkspaceRouter />
        </AuthGate>
      </PortalProvider>
    </PortalErrorBoundary>
  );
}