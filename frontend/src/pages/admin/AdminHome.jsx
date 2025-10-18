import React from 'react'
import AdminSidebar from '../../components/admin/Sidebar'
import MainDashboard from '../../components/admin/MainDashboard'

const AdminHome = () => {
    return (
        <>
            <div className="flex w-full">
                <AdminSidebar />
                <MainDashboard />
            </div>
        </>
    )
}

export default AdminHome