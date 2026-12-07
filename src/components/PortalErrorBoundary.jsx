import React from 'react';
export default class PortalErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected rendering error' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg max-w-md w-full space-y-3 text-xs">
            <div className="text-base font-extrabold text-rose-700">Portal Recovery Mode</div>
            <p className="text-slate-600">Resetting cached browser test state ({this.state.errorMessage}).</p>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="w-full py-2.5 bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-800"
            >
              Reset Storage & Reload Portal
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
