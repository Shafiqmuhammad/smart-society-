
import React from 'react';
import { User, UserStatus } from '../types';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const mockUsers: User[] = [
  { name: 'Rohan Sharma', role: 'Management', houseNo: 'A-405', contact: 'Active', status: UserStatus.Active },
  { name: 'Resident', role: 'N/A', houseNo: 'N/A', contact: '99125-XX...', status: UserStatus.Active },
  { name: 'Priya Singh', role: 'Resident', houseNo: '99123-XXXX', contact: 'Active', status: UserStatus.Active },
  { name: 'Amit Patel', role: 'Management', houseNo: 'B Tower', contact: 'Active', status: UserStatus.Active },
  { name: 'Lakshmi Devi', role: 'Resident', houseNo: 'Resident', contact: 'Edit | Activate', status: UserStatus.Inactive },
  { name: '87654 Activate', role: 'Inactive', houseNo: 'Inactive', contact: 'Edit | Activate', status: UserStatus.Inactive },
];

const StatusBadge: React.FC<{ status: UserStatus }> = ({ status }) => {
  const isActive = status === UserStatus.Active;
  return (
    <div className="flex items-center">
      <span className={`h-2.5 w-2.5 rounded-full mr-2 ${isActive ? 'bg-green-500' : 'bg-gray-400'}`}></span>
      <span>{status}</span>
    </div>
  );
};

const UserTable: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-s-dark-blue">Management Portal</h2>
          <p className="text-s-text-gray">User Management</p>
        </div>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="pl-10 pr-4 py-2 w-full md:w-auto border border-gray-300 rounded-lg focus:ring-2 focus:ring-s-light-blue focus:outline-none"
            />
          </div>
          <div className="text-right">
            <p className="font-semibold text-s-dark-blue">10:30 AM</p>
            <p className="text-sm text-s-text-gray">Tuesday</p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b-2 border-gray-200">
            <tr>
              <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Name</th>
              <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Role</th>
              <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Contact</th>
              <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Status</th>
              <th className="py-3 px-4 font-semibold text-s-text-gray text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((user, index) => (
              <tr key={index} className="border-b border-gray-100">
                <td className="py-4 px-4 font-semibold text-s-dark-blue">{user.name}</td>
                <td className="py-4 px-4 text-gray-600">{user.role}</td>
                <td className="py-4 px-4 text-gray-600">{user.houseNo}</td>
                <td className="py-4 px-4 text-gray-600">
                  <StatusBadge status={user.status} />
                </td>
                <td className="py-4 px-4 text-gray-600">
                  {user.status === UserStatus.Active ? (
                     <a href="#" className="font-medium text-s-teal hover:underline">Track</a>
                  ) : (
                    <div>
                      <a href="#" className="font-medium text-s-light-blue hover:underline">Edit</a>
                      <span className="mx-2 text-gray-300">|</span>
                      <a href="#" className="font-medium text-s-teal hover:underline">Activate</a>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;
