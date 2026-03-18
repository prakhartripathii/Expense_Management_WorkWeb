import { useState } from 'react'
import { Plus, Save, Plane, Globe } from 'lucide-react'

type TravelType = 'domestic' | 'international'

interface TravelClaimItem {
  id: string
  type: TravelType
  purpose: string
  fromDate: string
  toDate: string
  amount: string
  status: string
}

export default function TravelClaim() {
  const [activeTab, setActiveTab] = useState<TravelType>('domestic')
  const [showForm, setShowForm] = useState(false)
  const [claims, setClaims] = useState<TravelClaimItem[]>([
    {
      id: '1',
      type: 'domestic',
      purpose: 'Client meeting - Mumbai',
      fromDate: '2024-01-10',
      toDate: '2024-01-12',
      amount: '₹15,000',
      status: 'pending',
    },
    {
      id: '2',
      type: 'international',
      purpose: 'Conference - Singapore',
      fromDate: '2024-01-20',
      toDate: '2024-01-23',
      amount: '₹85,000',
      status: 'approved',
    },
  ])

  const [formData, setFormData] = useState({
    type: 'domestic' as TravelType,
    purpose: '',
    fromDate: '',
    toDate: '',
    destination: '',
    amount: '',
    description: '',
  })

  const filteredClaims = claims.filter(c => c.type === activeTab)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newClaim: TravelClaimItem = {
      id: Date.now().toString(),
      type: formData.type,
      purpose: formData.purpose,
      fromDate: formData.fromDate,
      toDate: formData.toDate,
      amount: formData.amount ? `₹${formData.amount}` : '0',
      status: 'pending',
    }
    setClaims([...claims, newClaim])
    setShowForm(false)
    setFormData({
      type: activeTab,
      purpose: '',
      fromDate: '',
      toDate: '',
      destination: '',
      amount: '',
      description: '',
    })
    alert(`${activeTab === 'domestic' ? 'Domestic' : 'International'} travel claim submitted successfully!`)
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Travel Claim</h1>
            <p className="text-gray-600">Submit and track Domestic & International travel claims</p>
          </div>
          <button
            onClick={() => {
              setFormData(prev => ({ ...prev, type: activeTab }))
              setShowForm(!showForm)
            }}
            className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>New Travel Claim</span>
          </button>
        </div>
      </div>

      {/* Tabs: Domestic | International */}
      <div className="bg-white rounded-lg shadow-md p-2 flex space-x-2">
        <button
          onClick={() => setActiveTab('domestic')}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
            activeTab === 'domestic'
              ? 'bg-purple-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Plane className="w-5 h-5" />
          <span>Domestic</span>
        </button>
        <button
          onClick={() => setActiveTab('international')}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
            activeTab === 'international'
              ? 'bg-purple-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Globe className="w-5 h-5" />
          <span>International</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            New {activeTab === 'domestic' ? 'Domestic' : 'International'} Travel Claim
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <input type="hidden" value={activeTab} onChange={() => {}} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Purpose of Travel *</label>
                <input
                  type="text"
                  value={formData.purpose}
                  onChange={(e) => setFormData(prev => ({ ...prev, purpose: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="e.g. Client meeting, Conference"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">From Date *</label>
                <input
                  type="date"
                  value={formData.fromDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, fromDate: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">To Date *</label>
                <input
                  type="date"
                  value={formData.toDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, toDate: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
                <input
                  type="text"
                  value={formData.destination}
                  onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="City / Country"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount (₹) *</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Total travel expense"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={3}
                placeholder="Flight, hotel, per-diem details..."
              />
            </div>
            <div className="flex space-x-4 pt-4">
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <Save className="w-5 h-5" />
                <span>Submit Claim</span>
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium px-6 py-3 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          My {activeTab === 'domestic' ? 'Domestic' : 'International'} Travel Claims
        </h2>
        <div className="space-y-3">
          {filteredClaims.length === 0 ? (
            <p className="text-gray-500 py-8 text-center">No {activeTab} travel claims yet.</p>
          ) : (
            filteredClaims.map((claim) => (
              <div key={claim.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">{claim.purpose}</p>
                  <p className="text-sm text-gray-600">
                    {claim.fromDate} – {claim.toDate}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{claim.amount}</p>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      claim.status === 'approved'
                        ? 'bg-green-100 text-green-800'
                        : claim.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {claim.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
