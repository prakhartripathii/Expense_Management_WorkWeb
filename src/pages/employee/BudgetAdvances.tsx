import { useState } from 'react'
import { DollarSign, Plus, Clock, CheckCircle, AlertCircle } from 'lucide-react'

interface AdvanceRequest {
  id: string
  amount: string
  purpose: string
  requestDate: string
  status: 'pending' | 'approved' | 'rejected' | 'settled'
  settlementDueDate?: string
  settledDate?: string
}

export default function BudgetAdvances() {
  const [showRequestForm, setShowRequestForm] = useState(false)
  const [advances, setAdvances] = useState<AdvanceRequest[]>([
    {
      id: '1',
      amount: '₹25,000',
      purpose: 'Travel advance - Client visit',
      requestDate: '2024-01-10',
      status: 'approved',
      settlementDueDate: '2024-02-10',
    },
    {
      id: '2',
      amount: '₹15,000',
      purpose: 'Conference registration',
      requestDate: '2024-01-05',
      status: 'settled',
      settledDate: '2024-01-18',
    },
    {
      id: '3',
      amount: '₹30,000',
      purpose: 'Project advance',
      requestDate: '2024-01-15',
      status: 'pending',
    },
  ])

  const [formData, setFormData] = useState({
    amount: '',
    purpose: '',
    expectedSettlementDate: '',
  })

  const eligibilityLimit = '₹50,000'
  const settlementDays = '30'
  const totalAdvanceBalance = '₹25,000'
  const unsettledCount = advances.filter(a => a.status === 'approved' || a.status === 'pending').length

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault()
    const newAdvance: AdvanceRequest = {
      id: Date.now().toString(),
      amount: formData.amount ? `₹${formData.amount}` : '₹0',
      purpose: formData.purpose,
      requestDate: new Date().toISOString().split('T')[0],
      status: 'pending',
    }
    setAdvances([...advances, newAdvance])
    setShowRequestForm(false)
    setFormData({ amount: '', purpose: '', expectedSettlementDate: '' })
    alert('Advance request submitted successfully!')
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-blue-100 text-blue-800',
      rejected: 'bg-red-100 text-red-800',
      settled: 'bg-green-100 text-green-800',
    }
    return (
      <span className={`text-xs px-2 py-1 rounded ${styles[status as keyof typeof styles] || 'bg-gray-100'}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Budget & Advances</h1>
            <p className="text-gray-600">Request advances and track settlement</p>
          </div>
          <button
            onClick={() => setShowRequestForm(!showRequestForm)}
            className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Request Advance</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Advance Eligibility Limit</p>
              <p className="text-xl font-bold text-gray-900">{eligibilityLimit}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Settlement Timeline</p>
              <p className="text-xl font-bold text-gray-900">{settlementDays} days</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Unsettled Advances</p>
              <p className="text-xl font-bold text-gray-900">{unsettledCount}</p>
            </div>
          </div>
        </div>
      </div>

      {showRequestForm && (
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Request Advance</h2>
          <form onSubmit={handleSubmitRequest} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount (₹) *</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Max: 50,000"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Eligibility limit: {eligibilityLimit}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expected Settlement Date
                </label>
                <input
                  type="date"
                  value={formData.expectedSettlementDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, expectedSettlementDate: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Purpose *</label>
              <textarea
                value={formData.purpose}
                onChange={(e) => setFormData(prev => ({ ...prev, purpose: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={3}
                placeholder="Describe the purpose of advance..."
                required
              />
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-sm text-amber-800">
                <strong>Note:</strong> Unsettled advances may block new advance requests as per policy. Please settle within {settlementDays} days.
              </p>
            </div>
            <div className="flex space-x-4 pt-4">
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Submit Request</span>
              </button>
              <button
                type="button"
                onClick={() => setShowRequestForm(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium px-6 py-3 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">My Advances</h2>
        <div className="space-y-3">
          {advances.map((advance) => (
            <div
              key={advance.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <div>
                <p className="font-medium text-gray-900">{advance.amount}</p>
                <p className="text-sm text-gray-600">{advance.purpose}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Requested: {advance.requestDate}
                  {advance.settlementDueDate && ` • Due: ${advance.settlementDueDate}`}
                  {advance.settledDate && ` • Settled: ${advance.settledDate}`}
                </p>
              </div>
              <div>{getStatusBadge(advance.status)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
