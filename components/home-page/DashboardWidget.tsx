import {
  Heart,
  Zap,
  ChevronRight,
  HelpCircle,
  X,
  ArrowUpRight,
} from "lucide-react";

export default function DashboardWidget() {
  return (
    <div className="w-full max-w-md mx-auto space-y-3 font-sans text-gray-800 relative">
      <div className="relative">
        <div
          className="w-[60%] md:w-[38%] bg-white px-4 pt-2 pb-1 rounded-tl-2xl border border-gray-100 border-b-0 border-r-0 relative z-10"
          style={{
            clipPath: "polygon(0 0, 70% 0, calc(100% - 16px) 100%, 0 100%)",
          }}
        >
          <h3 className="text-base text-gray-900">Things to do</h3>
        </div>
        <div className="space-y-2 p-4 bg-white rounded-b-2xl rounded-tr-2xl shadow-sm -mt-[1px]">
          <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50">
            <div className="flex items-center gap-3">
              <Heart className="w-4 h-4 text-gray-500" />
              <span className="text-[10px] md:font-medium text-gray-700">
                Select new benefits for your employees
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-[10px] font-semibold text-gray-500 bg-white border border-gray-200 px-1.5 py-0.5 rounded-md">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                Overdue
              </span>
              <ChevronRight className="w-3 h-3 text-gray-400" />
            </div>
          </div>
          <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 flex items-center justify-center border border-gray-400 rounded-full">
                <span className="text-[10px] text-gray-500">$</span>
              </div>
              <span className="text-[10px] md:font-medium text-gray-700">
                Process contractor invoices
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-[10px] font-semibold text-gray-500 bg-white border border-gray-200 px-1.5 py-0.5 rounded-md">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                1 day left
              </span>
              <ChevronRight className="w-3 h-3 text-gray-400" />
            </div>
          </div>
          <div className="flex items-center justify-between p-2 rounded-xl bg-blue-50 border border-blue-100">
            <div className="flex items-center gap-3">
              <Zap className="w-4 h-4 text-blue-600 fill-current" />
              <span className="text-xs font-medium text-gray-900">
                Pay contractor invoices
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-[10px] font-semibold text-blue-600 bg-white border border-blue-100 px-1.5 py-0.5 rounded-md shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                Today
              </span>
              <ChevronRight className="w-3 h-3 text-blue-400" />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-3 md:p-4 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-base text-gray-900 tracking-tight">
            Approve invoices
          </h3>
          <div className="text-gray-400">
            <HelpCircle className="w-4 h-4" />
          </div>
        </div>
        <div className="grid grid-cols-[1.5fr_1fr_1fr_auto] gap-2 mb-2 px-1">
          <span className="text-[8px] md:text-[10px] text-gray-700 uppercase">Contractor Name</span>
          <span className="text-[8px] md:text-[10px] text-gray-700 uppercase">Invoice Number</span>
          <span className="text-[8px] md:text-[10px] text-gray-700 uppercase text-right md:pr-6 whitespace-nowrap">Invoice Amount</span>
          <span className="w-4" />
        </div>
        <div className="space-y-1 mb-2">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_auto] gap-2 items-center p-1 rounded-lg">
            <div className="flex items-center gap-2">
              <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Pedro" className="w-6 md:w-8 h-6 md:h-8 rounded-full border border-gray-100" />
              <span className="text-[9px] md:text-xs font-medium text-gray-800">Pedro Lopez</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[8px] md:text-xs text-gray-600 border-b border-gray-300 leading-tight">CI-02494589</span>
              <ArrowUpRight className="w-3 h-3 text-gray-400" />
            </div>
            <div className="text-right flex items-center justify-end gap-2">
              <span className="text-[8px] md:text-xs text-gray-600">1,000.00 EUR</span>
              <span className="text-[8px] md:text-xs">🇵🇹</span>
            </div>
            <div className="p-1 rounded text-gray-400">
              <X className="w-3 h-3" />
            </div>
          </div>
          <div className="grid grid-cols-[1.5fr_1fr_1fr_auto] gap-2 items-center p-1 rounded-lg">
            <div className="flex items-center gap-2">
              <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Anne" className="w-6 md:w-8 h-6 md:h-8 rounded-full border border-gray-100" />
              <span className="text-[9px] md:text-xs font-medium text-gray-800">Anne Plock</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[8px] md:text-xs text-gray-600 border-b border-gray-300 leading-tight">CI-02477589</span>
              <ArrowUpRight className="w-3 h-3 text-gray-400" />
            </div>
            <div className="text-right flex items-center justify-end gap-2">
              <span className="text-[8px] md:text-xs text-gray-600">1,000.00 EUR</span>
              <span className="text-[8px] md:text-xs">🇩🇪</span>
            </div>
            <div className="p-1 rounded text-gray-400">
              <X className="w-3 h-3" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 pt-2">
          <div className="text-xs font-medium text-gray-500 px-4 py-2 rounded-full border border-gray-200 bg-white">Go back</div>
          <div className="flex-1 text-[8px] md:text-xs text-white bg-[#213781] px-4 py-2 rounded-full flex items-center justify-center gap-2 shadow-sm shadow-blue-200">
            <div className="w-4 h-4 border border-white rounded flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-[1px]" />
            </div>
            Approve and continue to payment
          </div>
        </div>
      </div>
    </div>
  );
}
