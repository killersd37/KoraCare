import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const BeneficiaryList = () => {
    const [beneficiaries, setBeneficiaries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBeneficiaries();
    }, []);

    const fetchBeneficiaries = async () => {
        try {
            const { data } = await api.get('/beneficiaries');
            setBeneficiaries(data);
        } catch (error) {
            console.error('Error fetching beneficiaries', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this beneficiary?')) {
            try {
                await api.delete(`/beneficiaries/${id}`);
                setBeneficiaries(beneficiaries.filter(b => b.id !== id));
            } catch (error) {
                console.error('Error deleting beneficiary', error);
                alert('Failed to delete');
            }
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Beneficiaries</h2>
                <Link to="/beneficiaries/new" className="bg-blue-500 text-white px-4 py-2 rounded flex items-center hover:bg-blue-600">
                    <FaPlus className="mr-2" /> Add New
                </Link>
            </div>
            <div className="bg-white shadow-md rounded overflow-x-auto">
                <table className="min-w-full leading-normal">
                    <thead>
                        <tr>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Name
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                National ID
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Phone
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Address
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {beneficiaries.map((b) => (
                            <tr key={b.id}>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    {b.firstName} {b.lastName}
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    {b.nationalId}
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    {b.phone}
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    {b.address}
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    <Link to={`/beneficiaries/${b.id}/edit`} className="text-blue-600 hover:text-blue-900 mr-4">
                                        <FaEdit />
                                    </Link>
                                    <button onClick={() => handleDelete(b.id)} className="text-red-600 hover:text-red-900">
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BeneficiaryList;
