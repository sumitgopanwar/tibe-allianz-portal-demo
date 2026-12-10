import React from 'react';
import PortalErrorBoundary from './components/PortalErrorBoundary';
import { PortalProvider } from './context/PortalProvider';
import { usePortal } from './context/PortalContext';
import AuthGate from './components/AuthGate';
import PortalLayout from './layout/PortalLayout';
import OverallDashboard from './components/OverallDashboard';

// HRMS Sub-Tabs (8)
import OnboardingTab from './modules/hrms/OnboardingTab';
import AttendanceTab from './modules/hrms/AttendanceTab';
import TimesheetTab from './modules/hrms/TimesheetTab';
import ExpensesLeavesTab from './modules/hrms/ExpensesLeavesTab';
import PayrollTab from './modules/hrms/PayrollTab';
import ClientVisitsTab from './modules/hrms/ClientVisitsTab';
import EventsTab from './modules/hrms/EventsTab';
import LoansTab from './modules/hrms/LoansTab';

// CRM Sub-Tabs (6)
import CrmDashboardTab from './modules/crm/CrmDashboardTab';
import PipelineTab from './modules/crm/PipelineTab';
import SocialLeadsTab from './modules/crm/SocialLeadsTab';
import ProjectsTab from './modules/crm/ProjectsTab';
import RenewalsTab from './modules/crm/RenewalsTab';
import PreSalesTab from './modules/crm/PreSalesTab';
import EstimatesTab from './modules/crm/EstimatesTab';
import TicketsTab from './modules/crm/TicketsTab';

// Accounts Sub-Tabs (6)
import InvoicesTab from './modules/accounts/InvoicesTab';
import SalesPurchaseTab from './modules/accounts/SalesPurchaseTab';
import CashBookTab from './modules/accounts/CashBookTab';
import BankStatementTab from './modules/accounts/BankStatementTab';
import AssetWarrantyTab from './modules/accounts/AssetWarrantyTab';
import ComplianceTab from './modules/accounts/ComplianceTab';

function WorkspaceRouter() {
  const { currentUser, activeSuite, subTab } = usePortal();
  const isLeadership = Boolean(currentUser?.isAdminOrHr || currentUser?.canManageProfiles);

  const renderActiveView = () => {
    if (!isLeadership) {
      switch (subTab) {
        case 'onboarding': return <OnboardingTab />;
        case 'attendance': return <AttendanceTab />;
        case 'timesheet': return <TimesheetTab />;
        case 'ess': return <ExpensesLeavesTab />;
        case 'clientVisits': return <ClientVisitsTab />;
        case 'events': return <EventsTab />;
        case 'loans': return <LoansTab />;
        default: return <AttendanceTab />;
      }
    }

    if (activeSuite === 'overview') {
      return <OverallDashboard />;
    }

    if (activeSuite === 'hrms') {
      switch (subTab) {
        case 'onboarding': return <OnboardingTab />;
        case 'attendance': return <AttendanceTab />;
        case 'timesheet': return <TimesheetTab />;
        case 'ess': return <ExpensesLeavesTab />;
        case 'payroll': return <PayrollTab />;
        case 'clientVisits': return <ClientVisitsTab />;
        case 'events': return <EventsTab />;
        case 'loans': return <LoansTab />;
        default: return <OnboardingTab />;
      }
    }

    if (activeSuite === 'crm') {
      switch (subTab) {
        case 'crmDashboard': return <CrmDashboardTab />;
        case 'pipeline': return <PipelineTab />;
        case 'socialLeads': return <SocialLeadsTab />;
        case 'projects': return <ProjectsTab />;
        case 'renewals': return <RenewalsTab />;
        case 'presales': return <PreSalesTab />;
        case 'estimates': return <EstimatesTab />;
        case 'tickets': return <TicketsTab />;
        default: return <CrmDashboardTab />;
      }
    }

    switch (subTab) {
      case 'invoices': return <InvoicesTab />;
      case 'salesPurchase': return <SalesPurchaseTab />;
      case 'cashBook': return <CashBookTab />;
      case 'bankStatement': return <BankStatementTab />;
      case 'assets': return <AssetWarrantyTab />;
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