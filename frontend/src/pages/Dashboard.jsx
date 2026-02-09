import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { FaUsers, FaHandHoldingHeart, FaUserShield } from 'react-icons/fa';

const Dashboard = () => {
    const [stats, setStats] = useState({
        beneficiaries: 0,
        aidRecords: 0,
        users: 0,
        totalAidAmount: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/reports/stats');
                setStats(data);
            } catch (error) {
                console.error('Error fetching stats', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) return <div>Loading stats...</div>;

    const StatCard = ({ title, value, icon, color }) => (
        <div className={`bg-white p-6 rounded shadow-md border-l-4 ${color} flex items-center`}>
            <div className={`p-3 rounded-full mr-4 ${color.replace('border-', 'bg-').replace('500', '100')}`}>
                {icon}
            </div>
            <div>
                <p className="text-gray-500 text-sm">{title}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </div>
    );

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Beneficiaries"
                    value={stats.beneficiaries}
                    icon={<FaUsers className="text-blue-500" />}
                    color="border-blue-500"
                />
                <StatCard
                    title="Total Aid Distributed"
                    value={stats.totalAidAmount}
                    icon={<FaHandHoldingHeart className="text-green-500" />}
                    color="border-green-500"
                />
                <StatCard
                    title="Aid Records"
                    value={stats.aidRecords}
                    icon={<FaHandHoldingHeart className="text-green-500" />}
                    color="border-green-500"
                />
                <StatCard
                    title="Active Users"
                    value={stats.users}
                    icon={<FaUserShield className="text-purple-500" />}
                    color="border-purple-500"
                />
            </div>
        </div>
    );
};

export default Dashboard;
