
import React, { useState } from 'react';
import { User, AccessLevel } from '../../types';
import { Search, Edit, Trash2, Shield, User as UserIcon, CheckCircle, XCircle, Save, X, Plus } from 'lucide-react';

interface UserManagerProps {
  users: User[];
  onUpdate: (user: User) => void;
  onDelete: (id: string) => void;
  onAdd: (user: User) => void;
}

const UserManager: React.FC<UserManagerProps> = ({ users, onUpdate, onDelete, onAdd }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSave = () => {
    if (editingUser) {
      const exists = users.find(u => u.id === editingUser.id);
      if (exists) {
        onUpdate(editingUser);
      } else {
        onAdd(editingUser);
      }
      setEditingUser(null);
    }
  };

  const handleCreate = () => {
    setEditingUser({
      id: Date.now().toString(),
      name: '',
      email: '',
      phone: '',
      role: AccessLevel.USER,
      status: 'Active',
      wishlist: [],
      registeredDate: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search users..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div className="flex gap-4 items-center">
          <div className="text-sm text-slate-500">
            Total Users: <span className="font-bold text-slate-800">{users.length}</span>
          </div>
          <button 
            onClick={handleCreate}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-indigo-700"
          >
             <Plus size={18} /> Add User
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="p-4">User</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
              <th className="p-4">Joined</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredUsers.map(user => (
              <tr key={user.id} className="hover:bg-slate-50">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">{user.name}</div>
                      <div className="text-xs text-slate-500">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-slate-600">{user.phone || '-'}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
                    user.role === AccessLevel.ADMIN ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {user.role === AccessLevel.ADMIN ? <Shield size={12} /> : <UserIcon size={12} />}
                    {user.role}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
                    user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {user.status === 'Active' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                    {user.status}
                  </span>
                </td>
                <td className="p-4 text-slate-500">{user.registeredDate}</td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setEditingUser(user)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => onDelete(user.id)} className="p-2 text-red-500 hover:bg-red-50 rounded">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit/Create Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">{users.find(u => u.id === editingUser.id) ? 'Edit User' : 'Create User'}</h3>
              <button onClick={() => setEditingUser(null)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input 
                  type="text" 
                  value={editingUser.name} 
                  onChange={(e) => setEditingUser({...editingUser, name: e.target.value})}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white text-black"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input 
                  type="email" 
                  value={editingUser.email} 
                  onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white text-black"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  value={editingUser.phone || ''} 
                  onChange={(e) => setEditingUser({...editingUser, phone: e.target.value})}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white text-black"
                  placeholder="+1 234 567 8900"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                  <select 
                    value={editingUser.role} 
                    onChange={(e) => setEditingUser({...editingUser, role: e.target.value as AccessLevel})}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white text-black"
                  >
                    <option value={AccessLevel.USER}>User</option>
                    <option value={AccessLevel.ADMIN}>Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <select 
                    value={editingUser.status} 
                    onChange={(e) => setEditingUser({...editingUser, status: e.target.value as 'Active' | 'Inactive'})}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white text-black"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setEditingUser(null)} className="px-4 py-2 text-slate-600 font-medium">Cancel</button>
              <button onClick={handleSave} className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2">
                <Save size={18} /> {users.find(u => u.id === editingUser.id) ? 'Save Changes' : 'Create User'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManager;