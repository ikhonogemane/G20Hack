interface ImpactMetrics {
  villageCount: number;
  entrepreneurCount: number;
  totalRevenue: number;
  jobsCreated: number;
}

interface ImpactChartProps {
  type: 'revenue' | 'geographic';
  data?: ImpactMetrics;
}

export default function ImpactChart({ type, data }: ImpactChartProps) {
  if (type === 'revenue') {
    // Revenue growth chart placeholder
    const revenueData = [
      { month: 'Jan', amount: 45000 },
      { month: 'Feb', amount: 52000 },
      { month: 'Mar', amount: 61000 },
      { month: 'Apr', amount: 73000 },
      { month: 'May', amount: 89000 },
      { month: 'Jun', amount: 105000 },
    ];

    return (
      <div className="h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
        <div className="w-full h-full flex items-end justify-between space-x-2">
          {revenueData.map((item, index) => (
            <div key={item.month} className="flex flex-col items-center flex-1">
              <div 
                className="w-full bg-gradient-to-t from-terracotta to-coral rounded-t-sm transition-all duration-1000 ease-out"
                style={{ 
                  height: `${(item.amount / 105000) * 200}px`,
                  animationDelay: `${index * 200}ms`
                }}
              />
              <span className="text-xs text-gray-600 mt-2">{item.month}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Monthly revenue growth showing 156% increase over 6 months
          </p>
          <p className="text-xs text-green-600 mt-1">
            Current: ${data?.totalRevenue ? (data.totalRevenue / 1000).toFixed(0) : '2,800'}K total revenue
          </p>
        </div>
      </div>
    );
  }

  if (type === 'geographic') {
    // Geographic distribution placeholder
    const countries = [
      { name: 'India', villages: 18, color: 'bg-terracotta' },
      { name: 'Peru', villages: 8, color: 'bg-forest' },
      { name: 'Mali', villages: 6, color: 'bg-coral' },
      { name: 'Mexico', villages: 7, color: 'bg-amber' },
      { name: 'Morocco', villages: 5, color: 'bg-sage' },
      { name: 'Guatemala', villages: 4, color: 'bg-deep-blue' },
      { name: 'Vietnam', villages: 2, color: 'bg-purple-500' },
      { name: 'Ghana', villages: 2, color: 'bg-green-500' },
    ];

    return (
      <div className="h-64 bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
        <div className="w-full h-full relative">
          {/* World Map Representation */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-full h-48 text-green-200" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          
          {/* Country Distribution */}
          <div className="absolute bottom-0 left-0 right-0">
            <div className="grid grid-cols-4 gap-2">
              {countries.map((country) => (
                <div key={country.name} className="text-center">
                  <div 
                    className={`w-4 h-4 ${country.color} rounded-full mx-auto mb-1 opacity-80`}
                  />
                  <div className="text-xs text-gray-700 font-medium">{country.name}</div>
                  <div className="text-xs text-gray-500">{country.villages} villages</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Villages distributed across {countries.length} countries and 4 continents
          </p>
          <p className="text-xs text-green-600 mt-1">
            Total: {data?.villageCount || countries.reduce((sum, c) => sum + c.villages, 0)} active village partners
          </p>
        </div>
      </div>
    );
  }

  return null;
}
