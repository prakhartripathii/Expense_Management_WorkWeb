import { useState } from 'react'
import { Save, Plane, Globe } from 'lucide-react'

interface TravelConfig {
  type: 'domestic' | 'international'
  bands: string[]
  dailyLimit: string
  perDiemRate: string
  flightAllowed: boolean
  hotelAllowed: boolean
  receiptMandatory: boolean
  maxTripDays: string
}

export default function TravelSetup() {
  const [activeTab, setActiveTab] = useState<'domestic' | 'international'>('domestic')
  const [domesticConfig, setDomesticConfig] = useState<TravelConfig>({
    type: 'domestic',
    bands: ['A', 'B', 'C'],
    dailyLimit: '5000',
    perDiemRate: '2500',
    flightAllowed: true,
    hotelAllowed: true,
    receiptMandatory: true,
    maxTripDays: '30',
  })
  const [internationalConfig, setInternationalConfig] = useState<TravelConfig>({
    type: 'international',
    bands: ['A', 'B'],
    dailyLimit: '15000',
    perDiemRate: '7500',
    flightAllowed: true,
    hotelAllowed: true,
    receiptMandatory: true,
    maxTripDays: '15',
  })

  const [showBandModal, setShowBandModal] = useState<'domestic' | 'international' | null>(null)
  const availableBands = ['A', 'B', 'C', 'D', 'E']

  const updateConfig = (
    type: 'domestic' | 'international',
    field: keyof TravelConfig,
    value: string | string[] | boolean
  ) => {
    if (type === 'domestic') {
      setDomesticConfig(prev => ({ ...prev, [field]: value }))
    } else {
      setInternationalConfig(prev => ({ ...prev, [field]: value }))
    }
  }

  const toggleBand = (type: 'domestic' | 'international', band: string) => {
    const config = type === 'domestic' ? domesticConfig : internationalConfig
    const newBands = config.bands.includes(band)
      ? config.bands.filter(b => b !== band)
      : [...config.bands, band]
    updateConfig(type, 'bands', newBands)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Travel Setup:', { domesticConfig, internationalConfig })
    alert('Travel configuration saved successfully!')
  }

  const currentConfig = activeTab === 'domestic' ? domesticConfig : internationalConfig
  const setCurrentConfig = activeTab === 'domestic' ? setDomesticConfig : setInternationalConfig

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-white">Travel Setup</h1>
        <p className="text-purple-100 mt-1">Configure Domestic and International travel policies</p>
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
          <span>Domestic Travel</span>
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
          <span>International Travel</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          {activeTab === 'domestic' ? 'Domestic' : 'International'} Travel Configuration
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Eligible Bands
              </label>
              <button
                type="button"
                onClick={() => setShowBandModal(activeTab)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg flex items-center justify-between hover:border-purple-500 transition-colors"
              >
                <span>{currentConfig.bands.length} selected</span>
                <span>→</span>
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Daily Limit (₹)
              </label>
              <input
                type="number"
                value={currentConfig.dailyLimit}
                onChange={(e) => setCurrentConfig(prev => ({ ...prev, dailyLimit: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Per-Diem Rate (₹)
              </label>
              <input
                type="number"
                value={currentConfig.perDiemRate}
                onChange={(e) => setCurrentConfig(prev => ({ ...prev, perDiemRate: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Trip Days
              </label>
              <input
                type="number"
                value={currentConfig.maxTripDays}
                onChange={(e) => setCurrentConfig(prev => ({ ...prev, maxTripDays: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={currentConfig.flightAllowed}
                onChange={(e) => setCurrentConfig(prev => ({ ...prev, flightAllowed: e.target.checked }))}
                className="w-4 h-4 text-purple-600 rounded"
              />
              <span className="text-sm text-gray-700">Flight / Travel Allowance</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={currentConfig.hotelAllowed}
                onChange={(e) => setCurrentConfig(prev => ({ ...prev, hotelAllowed: e.target.checked }))}
                className="w-4 h-4 text-purple-600 rounded"
              />
              <span className="text-sm text-gray-700">Hotel Allowance</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={currentConfig.receiptMandatory}
                onChange={(e) => setCurrentConfig(prev => ({ ...prev, receiptMandatory: e.target.checked }))}
                className="w-4 h-4 text-purple-600 rounded"
              />
              <span className="text-sm text-gray-700">Receipt Mandatory</span>
            </label>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
            >
              Save {activeTab === 'domestic' ? 'Domestic' : 'International'} Configuration
            </button>
          </div>
        </form>
      </div>

      {/* Band Selection Modal */}
      {showBandModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-xl font-semibold mb-4">Select Eligible Bands</h3>
            <div className="space-y-2">
              {availableBands.map((band) => {
                const config = showBandModal === 'domestic' ? domesticConfig : internationalConfig
                return (
                  <label
                    key={band}
                    className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={config.bands.includes(band)}
                      onChange={() => toggleBand(showBandModal, band)}
                      className="w-4 h-4 text-purple-600"
                    />
                    <span className="text-gray-700">Band {band}</span>
                  </label>
                )
              })}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowBandModal(null)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
