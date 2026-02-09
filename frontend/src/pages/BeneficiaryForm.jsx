import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useNavigate, useParams } from 'react-router-dom';

const BeneficiaryForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        gender: 'Male',
        address: '',
        phone: '',
        nationalId: '',
        uniqueId: ''
    });
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;

    useEffect(() => {
        if (isEdit) {
            const fetchBeneficiary = async () => {
                try {
                    const { data } = await api.get(`/beneficiaries/${id}`);
                    // Format date for input
                    if (data.dateOfBirth) data.dateOfBirth = data.dateOfBirth.split('T')[0];
                    setFormData(data);
                } catch (error) {
                    console.error('Error fetching beneficiary', error);
                }
            };
            fetchBeneficiary();
        }
    }, [id, isEdit]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEdit) {
                await api.put(`/beneficiaries/${id}`, formData);
            } else {
                await api.post('/beneficiaries', { ...formData, uniqueId: Date.now().toString() }); // Simple uniqueId gen
            }
            navigate('/beneficiaries');
        } catch (error) {
            console.error('Error saving beneficiary', error);
            alert('Error saving data');
        }
    };

    return (
        <div className="bg-white p-8 rounded shadow-md max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">{isEdit ? 'Edit Beneficiary' : 'New Beneficiary'}</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-gray-700">First Name</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full border p-2 rounded" required />
                </div>
                <div>
                    <label className="block text-gray-700">Last Name</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full border p-2 rounded" required />
                </div>
                <div>
                    <label className="block text-gray-700">Date of Birth</label>
                    <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className="w-full border p-2 rounded" required />
                </div>
                <div>
                    <label className="block text-gray-700">Gender</label>
                    <select name="gender" value={formData.gender} onChange={handleChange} className="w-full border p-2 rounded">
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                </div>
                <div className="md:col-span-2">
                    <label className="block text-gray-700">Address</label>
                    <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full border p-2 rounded" required />
                </div>
                <div>
                    <label className="block text-gray-700">Phone</label>
                    <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full border p-2 rounded" required />
                </div>
                <div>
                    <label className="block text-gray-700">National ID</label>
                    <input type="text" name="nationalId" value={formData.nationalId} onChange={handleChange} className="w-full border p-2 rounded" required />
                </div>
                <div className="md:col-span-2 mt-4">
                    <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full">
                        Save
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BeneficiaryForm;
