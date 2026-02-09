import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AidDistribution = () => {
    const [beneficiaries, setBeneficiaries] = useState([]);
    const [formData, setFormData] = useState({
        beneficiaryId: '',
        type: 'Food',
        amount: '',
        notes: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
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
        fetchBeneficiaries();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/aid', formData);
            alert('Aid distributed successfully');
            setFormData({ ...formData, amount: '', notes: '' });
        } catch (error) {
            console.error('Error distributing aid', error);
            alert('Failed to distribute aid');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="bg-white p-8 rounded shadow-md max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Distribute Aid</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-gray-700">Beneficiary</label>
                    <select name="beneficiaryId" value={formData.beneficiaryId} onChange={handleChange} className="w-full border p-2 rounded" required>
                        <option value="">Select Beneficiary</option>
                        {beneficiaries.map(b => (
                            <option key={b.id} value={b.id}>{b.firstName} {b.lastName} ({b.nationalId})</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700">Aid Type</label>
                    <select name="type" value={formData.type} onChange={handleChange} className="w-full border p-2 rounded">
                        <option value="Food">Food</option>
                        <option value="Medical">Medical</option>
                        <option value="Cash">Cash</option>
                        <option value="Education">Education</option>
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700">Amount / Quantity</label>
                    <input type="number" name="amount" value={formData.amount} onChange={handleChange} className="w-full border p-2 rounded" required />
                </div>
                <div>
                    <label className="block text-gray-700">Notes</label>
                    <textarea name="notes" value={formData.notes} onChange={handleChange} className="w-full border p-2 rounded h-24"></textarea>
                </div>
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 w-full">
                    Confirm Distribution
                </button>
            </form>
        </div>
    );
};

export default AidDistribution;
