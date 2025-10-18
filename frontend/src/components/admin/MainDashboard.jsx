import React, { useState } from 'react';
import AddProductModal from './AddProductModal';

// Icon components
const TrendingUpIcon = () => <div className="w-6 h-6">📈</div>;
const ShoppingCartIcon = () => <div className="w-6 h-6">🛒</div>;
const UsersIcon = () => <div className="w-6 h-6">👥</div>;
const PackageIcon = () => <div className="w-6 h-6">📦</div>;
const AlertIcon = () => <div className="w-5 h-5">⚠️</div>;
const CheckIcon = () => <div className="w-5 h-5">✅</div>;
const ClockIcon = () => <div className="w-5 h-5">⏰</div>;

const MainDashboard = () => {
    // Sample data - in real app, this would come from API
    const statsData = [
        {
            title: 'Total Revenue',
            value: '$24,580',
            change: '+12.5%',
            isPositive: true,
            icon: TrendingUpIcon,
            color: 'from-green-400 to-blue-500',
            description: 'From last month'
        },
        {
            title: 'Orders',
            value: '1,248',
            change: '+8.2%',
            isPositive: true,
            icon: ShoppingCartIcon,
            color: 'from-purple-400 to-pink-500',
            description: 'From last month'
        },
        {
            title: 'Customers',
            value: '8,426',
            change: '+15.3%',
            isPositive: true,
            icon: UsersIcon,
            color: 'from-orange-400 to-red-500',
            description: 'From last month'
        },
        {
            title: 'Products',
            value: '542',
            change: '+3.1%',
            isPositive: true,
            icon: PackageIcon,
            color: 'from-blue-400 to-cyan-500',
            description: 'Active products'
        }
    ];

    const recentOrders = [
        {
            id: '#ORD-7841',
            customer: 'Sarah Johnson',
            date: '2024-01-15',
            amount: '$248.99',
            status: 'delivered',
            items: 3
        },
        {
            id: '#ORD-7840',
            customer: 'Mike Chen',
            date: '2024-01-15',
            amount: '$149.50',
            status: 'processing',
            items: 2
        },
        {
            id: '#ORD-7839',
            customer: 'Emma Davis',
            date: '2024-01-14',
            amount: '$89.99',
            status: 'delivered',
            items: 1
        },
        {
            id: '#ORD-7838',
            customer: 'Alex Rodriguez',
            date: '2024-01-14',
            amount: '$324.75',
            status: 'shipped',
            items: 5
        },
        {
            id: '#ORD-7837',
            customer: 'Jessica Wilson',
            date: '2024-01-13',
            amount: '$199.99',
            status: 'pending',
            items: 2
        }
    ];

    const topProducts = [
        {
            name: 'Wireless Headphones',
            category: 'Electronics',
            price: '$129.99',
            sales: 142,
            revenue: '$18,458',
            trend: 'up'
        },
        {
            name: 'Smart Watch Pro',
            category: 'Electronics',
            price: '$299.99',
            sales: 89,
            revenue: '$26,699',
            trend: 'up'
        },
        {
            name: 'Running Shoes',
            category: 'Sports',
            price: '$89.99',
            sales: 156,
            revenue: '$14,038',
            trend: 'up'
        },
        {
            name: 'Coffee Maker',
            category: 'Home',
            price: '$79.99',
            sales: 67,
            revenue: '$5,359',
            trend: 'down'
        }
    ];

    const getStatusBadge = ( status ) => {
        const statusStyles = {
            delivered: 'bg-green-100 text-green-800',
            processing: 'bg-blue-100 text-blue-800',
            shipped: 'bg-purple-100 text-purple-800',
            pending: 'bg-yellow-100 text-yellow-800'
        };

        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[status]}`}>
                {status.charAt( 0 ).toUpperCase() + status.slice( 1 )}
            </span>
        );
    };

    const getTrendIndicator = ( trend ) => {
        return trend === 'up' ? '🟢' : '🔴';
    };

    const [isOpen, setIsOpen] = useState( false )

    return (
        <>
            <AddProductModal isOpen={isOpen} onClose={() => setIsOpen( false )} />
            <div className="h-[98vh] w-full overflow-y-scroll bg-gradient-to-br from-gray-50 to-blue-50 p-6">

                {/* Header */}
                <div className="mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
                            <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your store today.</p>
                        </div>
                        <div className="mt-4 sm:mt-0 flex space-x-3">
                            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                                Export Report
                            </button>
                            <button onClick={() => setIsOpen( true )} className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg">
                                Add Product
                            </button>
                        </div>
                    </div>

                    {/* Date Filter */}
                    <div className="flex items-center space-x-4 mt-6">
                        <select className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm">
                            <option>Last 7 days</option>
                            <option>Last 30 days</option>
                            <option>Last 3 months</option>
                            <option>Last year</option>
                        </select>
                        <div className="text-sm text-gray-500">
                            Updated just now
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {statsData.map( ( stat, index ) => (
                        <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                                    <div className="flex items-center space-x-2 mt-2">
                                        <span className={`text-sm font-medium ${stat.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                                            {stat.change}
                                        </span>
                                        <span className="text-gray-500 text-sm">{stat.description}</span>
                                    </div>
                                </div>
                                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                                    <stat.icon />
                                </div>
                            </div>
                        </div>
                    ) )}
                </div>

                {/* Charts and Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {/* Revenue Chart Area */}
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-gray-900">Revenue Overview</h3>
                            <select className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-1 text-sm">
                                <option>Monthly</option>
                                <option>Weekly</option>
                                <option>Daily</option>
                            </select>
                        </div>

                        {/* Simple Chart Representation */}
                        <div className="space-y-4">
                            <div className="flex items-end space-x-2 h-40">
                                {[40, 60, 75, 65, 85, 95, 100].map( ( height, index ) => (
                                    <div key={index} className="flex-1 flex flex-col items-center">
                                        <div
                                            className="w-full bg-gradient-to-t from-purple-500 to-blue-500 rounded-t-lg transition-all hover:opacity-80"
                                            style={{ height: `${height}%` }}
                                        ></div>
                                        <span className="text-xs text-gray-500 mt-2">Day {index + 1}</span>
                                    </div>
                                ) )}
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
                            <div>
                                <p className="text-sm text-gray-600">Average Daily Revenue</p>
                                <p className="text-lg font-semibold text-gray-900">$1,248</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-600">Growth</p>
                                <p className="text-lg font-semibold text-green-600">+12.5%</p>
                            </div>
                        </div>
                    </div>

                    {/* Recent Orders */}
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
                            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                                View All
                            </button>
                        </div>

                        <div className="space-y-4">
                            {recentOrders.map( ( order, index ) => (
                                <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                                            <ShoppingCartIcon />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{order.id}</p>
                                            <p className="text-sm text-gray-500">{order.customer}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-gray-900">{order.amount}</p>
                                        <div className="flex items-center space-x-2 mt-1">
                                            {getStatusBadge( order.status )}
                                        </div>
                                    </div>
                                </div>
                            ) )}
                        </div>
                    </div>
                </div>

                {/* Bottom Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Top Products */}
                    <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-gray-900">Top Selling Products</h3>
                            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                                See All Products
                            </button>
                        </div>

                        <div className="space-y-4">
                            {topProducts.map( ( product, index ) => (
                                <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg flex items-center justify-center">
                                            <PackageIcon />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{product.name}</p>
                                            <p className="text-sm text-gray-500">{product.category}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-gray-900">{product.revenue}</p>
                                        <div className="flex items-center space-x-2 mt-1 justify-end">
                                            <span className="text-sm text-gray-500">{product.sales} sales</span>
                                            <span className="text-sm">{getTrendIndicator( product.trend )}</span>
                                        </div>
                                    </div>
                                </div>
                            ) )}
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Stats</h3>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                    <CheckIcon />
                                    <div>
                                        <p className="font-medium text-gray-900">Orders Completed</p>
                                        <p className="text-sm text-gray-600">Today: 24 orders</p>
                                    </div>
                                </div>
                                <span className="text-2xl font-bold text-green-600">98%</span>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                    <ClockIcon />
                                    <div>
                                        <p className="font-medium text-gray-900">Pending Reviews</p>
                                        <p className="text-sm text-gray-600">12 products waiting</p>
                                    </div>
                                </div>
                                <span className="text-2xl font-bold text-yellow-600">12</span>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                    <AlertIcon />
                                    <div>
                                        <p className="font-medium text-gray-900">Low Stock Items</p>
                                        <p className="text-sm text-gray-600">Need restocking</p>
                                    </div>
                                </div>
                                <span className="text-2xl font-bold text-red-600">8</span>
                            </div>

                            <div className="mt-6 p-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white">
                                <p className="font-semibold">Store Performance</p>
                                <p className="text-sm opacity-90 mt-1">Excellent this week!</p>
                                <div className="w-full bg-white bg-opacity-20 rounded-full h-2 mt-3">
                                    <div className="bg-white h-2 rounded-full w-4/5"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default MainDashboard;