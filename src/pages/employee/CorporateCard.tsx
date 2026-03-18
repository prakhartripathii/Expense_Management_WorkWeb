import { CreditCard, Shield, Receipt } from 'lucide-react'

export default function CorporateCard() {
  const myCard = {
    cardNumber: '**** **** **** 1234',
    cardHolder: 'Demo User',
    validThru: '12/26',
    limit: '₹1,00,000',
    availableBalance: '₹72,500',
    allowedCategories: ['Travel', 'Food', 'Hotel', 'Fuel', 'Misc'],
    status: 'Active',
  }

  const recentTransactions = [
    { id: '1', date: '2024-01-15', description: 'Flight booking', category: 'Travel', amount: '₹12,500' },
    { id: '2', date: '2024-01-14', description: 'Hotel stay', category: 'Hotel', amount: '₹8,200' },
    { id: '3', date: '2024-01-12', description: 'Team lunch', category: 'Food', amount: '₹2,400' },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Corporate Card</h1>
        <p className="text-gray-600">View your assigned corporate card and usage</p>
      </div>

      {/* Card Display */}
      <div className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <CreditCard className="w-7 h-7" />
            </div>
            <div>
              <p className="text-purple-200 text-sm">Corporate Card</p>
              <p className="text-xl font-bold">{myCard.cardNumber}</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-green-500 bg-opacity-80 rounded-full text-sm font-medium">
            {myCard.status}
          </span>
        </div>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-purple-200 text-xs mb-1">Card Holder</p>
            <p className="text-lg font-semibold">{myCard.cardHolder}</p>
          </div>
          <div className="text-right">
            <p className="text-purple-200 text-xs mb-1">Valid Thru</p>
            <p className="text-lg font-semibold">{myCard.validThru}</p>
          </div>
        </div>
      </div>

      {/* Limit & Balance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Card Limit</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{myCard.limit}</p>
          <p className="text-sm text-gray-500 mt-1">Monthly limit as configured by Admin</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Available Balance</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{myCard.availableBalance}</p>
          <p className="text-sm text-gray-500 mt-1">Remaining for this period</p>
        </div>
      </div>

      {/* Allowed Categories */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Allowed Categories</h3>
        <p className="text-sm text-gray-600 mb-4">
          Use this card only for the following expense categories as per policy:
        </p>
        <div className="flex flex-wrap gap-3">
          {myCard.allowedCategories.map((category) => (
            <span
              key={category}
              className="px-4 py-2 bg-purple-50 text-purple-700 rounded-lg font-medium text-sm"
            >
              {category}
            </span>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 flex items-center space-x-2">
            <Receipt className="w-5 h-5" />
            <span>Recent Transactions</span>
          </h3>
        </div>
        <div className="space-y-3">
          {recentTransactions.map((txn) => (
            <div
              key={txn.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <div>
                <p className="font-medium text-gray-900">{txn.description}</p>
                <p className="text-sm text-gray-600">
                  {txn.date} • <span className="text-purple-600">{txn.category}</span>
                </p>
              </div>
              <p className="font-semibold text-gray-900">{txn.amount}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-4 text-center">
          Transaction details are as per policy. Settle expenses via expense claims.
        </p>
      </div>
    </div>
  )
}
