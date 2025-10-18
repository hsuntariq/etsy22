import React, { useState } from 'react';

// Icon components (you can replace these with actual icons from libraries like Heroicons)
const DashboardIcon = () => <div className="w-5 h-5">📊</div>;
const ProductsIcon = () => <div className="w-5 h-5">🛍️</div>;
const OrdersIcon = () => <div className="w-5 h-5">📦</div>;
const CustomersIcon = () => <div className="w-5 h-5">👥</div>;
const AnalyticsIcon = () => <div className="w-5 h-5">📈</div>;
const InventoryIcon = () => <div className="w-5 h-5">📋</div>;
const MarketingIcon = () => <div className="w-5 h-5">🎯</div>;
const SettingsIcon = () => <div className="w-5 h-5">⚙️</div>;
const CollapseIcon = () => <div className="w-4 h-4">«</div>;
const ExpandIcon = () => <div className="w-4 h-4">»</div>;

const AdminSidebar = () => {
    const [isCollapsed, setIsCollapsed] = useState( false );
    const [activeItem, setActiveItem] = useState( 'dashboard' );

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon, badge: null },
        { id: 'products', label: 'Products', icon: ProductsIcon, badge: '24' },
        { id: 'orders', label: 'Orders', icon: OrdersIcon, badge: '12' },
        { id: 'customers', label: 'Customers', icon: CustomersIcon, badge: null },
        { id: 'analytics', label: 'Analytics', icon: AnalyticsIcon, badge: 'New' },
        { id: 'inventory', label: 'Inventory', icon: InventoryIcon, badge: '3' },
        { id: 'marketing', label: 'Marketing', icon: MarketingIcon, badge: null },
        { id: 'settings', label: 'Settings', icon: SettingsIcon, badge: null },
    ];

    const toggleSidebar = () => {
        setIsCollapsed( !isCollapsed );
    };

    return (
        <div className="min-h-screen sticky top-0 bg-gradient-to-br from-purple-50 to-blue-50 flex">
            {/* Sidebar */}
            <div
                className={`bg-white shadow-2xl transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20' : 'w-64'
                    } flex flex-col border-r border-purple-100`}
            >
                {/* Header */}
                <div className="p-6 border-b border-purple-100">
                    <div className={`flex items-center justify-between ${isCollapsed ? 'flex-col space-y-2' : 'flex-row'}`}>
                        {!isCollapsed && (
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                                    <span className="text-white font-bold text-lg">E</span>
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                        EcomAdmin
                                    </h1>
                                    <p className="text-xs text-gray-500">Admin Panel</p>
                                </div>
                            </div>
                        )}
                        {isCollapsed && (
                            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-lg">E</span>
                            </div>
                        )}
                        <button
                            onClick={toggleSidebar}
                            className="p-2 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-600 transition-colors duration-200"
                        >
                            {isCollapsed ? <ExpandIcon /> : <CollapseIcon />}
                        </button>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-2">
                    {menuItems.map( ( item ) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveItem( item.id )}
                            className={`w-full flex items-center rounded-xl px-4 py-3 transition-all duration-200 group ${activeItem === item.id
                                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-200'
                                : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                                } ${isCollapsed ? 'justify-center' : 'justify-between'}`}
                        >
                            <div className="flex items-center space-x-3">
                                <item.icon />
                                {!isCollapsed && (
                                    <span className="font-medium">{item.label}</span>
                                )}
                            </div>

                            {!isCollapsed && item.badge && (
                                <span
                                    className={`px-2 py-1 text-xs rounded-full ${activeItem === item.id
                                        ? 'bg-white text-purple-600'
                                        : 'bg-purple-100 text-purple-600'
                                        }`}
                                >
                                    {item.badge}
                                </span>
                            )}
                        </button>
                    ) )}
                </nav>

                {/* User Profile */}
                <div className="p-4 border-t border-purple-100">
                    <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'}`}>
                        <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold">A</span>
                        </div>
                        {!isCollapsed && (
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-gray-800 truncate">Admin User</h3>
                                <p className="text-xs text-gray-500 truncate">admin@ecom.com</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Content Area (for demonstration) */}

        </div>
    );
};

export default AdminSidebar;