import { motion } from 'framer-motion';
import {
  Plus,
  Building2,
  ArrowRight,
} from 'lucide-react';
import { cardSpring } from '../../animations';
import { usePortal } from '../../context/PortalContext';

export default function PipelineTab() {
  const {
    currentCompany,
    deals,
    pipelineFilter,
    setPipelineFilter,
    setSelectedDealDrawer,
    setActiveModal,
    companyDeals,
    handleAdvanceDeal,
  } = usePortal();

  return (
    <>
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-base font-extrabold text-slate-900">Visual Sales Pipeline — {currentCompany.shortName}</h2>
                        <p className="text-xs text-slate-500">Click any client name to open their 360° Timeline Drawer, or advance deals to Won</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select value={pipelineFilter} onChange={(e) => setPipelineFilter(e.target.value)} className="text-xs font-semibold bg-white border border-slate-300 rounded-xl px-3 py-2">
                          <option value="ALL">All Pipelines</option>
                          <option value="IT Services">IT Services</option>
                          <option value="Software Products">Software Products</option>
                        </select>
                        <button onClick={() => setActiveModal('newLead')} className="px-3.5 py-2 bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5">
                          <Plus className="w-3.5 h-3.5" /> Add Deal
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {['New', 'Qualified', 'Proposal', 'Negotiation'].map((stage) => {
                        const stageDeals = companyDeals.filter((d) => d.stage === stage && (pipelineFilter === 'ALL' || d.pipeline === pipelineFilter));
                        const stageSum = stageDeals.reduce((acc, d) => acc + Number(d.value || 0), 0);
                        return (
                          <div key={stage} className="bg-slate-200/70 p-3 rounded-2xl border border-slate-200 flex flex-col gap-3">
                            <div className="flex items-center justify-between px-1">
                              <span className="text-xs font-extrabold text-slate-800">{stage} ({stageDeals.length})</span>
                              <span className="text-[11px] font-bold text-blue-700">₹{(stageSum / 100000).toFixed(1)}L</span>
                            </div>

                            <div className="space-y-2.5">
                              {stageDeals.map((d) => (
                                <motion.div key={d.id} {...cardSpring} className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs hover:border-blue-400 space-y-2 text-xs">
                                  <div className="flex items-start justify-between gap-2">
                                    <button onClick={() => setSelectedDealDrawer(d)} className="text-left font-bold text-blue-800 hover:underline flex items-center gap-1">
                                      <Building2 className="w-3.5 h-3.5 shrink-0" />
                                      <span>{d.company}</span>
                                    </button>
                                    <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded shrink-0">
                                      AI {d.winProb || '80%'}
                                    </span>
                                  </div>
                                  <div className="text-slate-600">{d.title}</div>
                                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                                    <span className="font-extrabold text-slate-900">₹{Number(d.value || 0).toLocaleString('en-IN')}</span>
                                    <button onClick={() => handleAdvanceDeal(d.id)} className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-700 hover:text-white font-bold flex items-center gap-1">
                                      <span>{d.stage === 'Negotiation' ? 'Mark Won ✓' : 'Next'}</span>
                                      {d.stage !== 'Negotiation' && <ArrowRight className="w-3 h-3" />}
                                    </button>
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
    </>
  );
}
