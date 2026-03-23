'use client';

import { useState, useEffect } from 'react';
import { getAdminUsers, toggleAdminUser } from '@/lib/api';
import { Users, Search } from 'lucide-react';

type AdminUser = { id: string; fullName: string; email: string; role: string; isActive: boolean; city?: string; createdAt: string };

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    getAdminUsers().then((data) => setUsers(data as AdminUser[])).catch(() => setUsers([])).finally(() => setLoading(false));
  }, []);

  async function handleToggle(id: string, current: boolean) {
    setUpdating(id);
    try {
      await toggleAdminUser(id, !current);
      setUsers((prev) => prev.map((u) => u.id === id ? { ...u, isActive: !current } : u));
    } catch {} finally { setUpdating(null); }
  }

  const filtered = users.filter((u) => !query || u.fullName.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase()));

  const roleLabel = (r: string) => r === 'ADMIN' ? 'Coordinador' : r === 'PROVIDER' ? 'Proveedor' : 'Miembro';
  const roleBadge = (r: string) => r === 'ADMIN' ? 'badge-danger' : r === 'PROVIDER' ? 'badge-info' : 'badge-brand';

  return (
    <div className="page-shell">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-[#ede8fb] rounded-2xl flex items-center justify-center">
          <Users className="w-6 h-6 text-[#5f27cd]" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-[#1e1b26]">Gestion de Usuarios</h1>
          <p className="text-[#6b6080]">{users.length} usuarios registrados</p>
        </div>
      </div>

      <div className="panel-section mb-5">
        <div className="relative">
          <Search className="w-5 h-5 text-[#9b93b0] absolute left-4 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Buscar por nombre o correo..." value={query} onChange={(e) => setQuery(e.target.value)} className="input-modern pl-12 !min-h-[46px]" />
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-16 rounded-2xl" />)}</div>
      ) : (
        <div className="panel-section p-0 overflow-x-auto">
          <table className="table-clean">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Correo</th>
                <th>Ciudad</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#ede8fb] flex items-center justify-center text-[#5f27cd] font-bold text-sm flex-shrink-0">
                        {u.fullName.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-semibold text-[#1e1b26]">{u.fullName}</span>
                    </div>
                  </td>
                  <td className="text-[#6b6080]">{u.email}</td>
                  <td className="text-[#6b6080]">{u.city ?? '-'}</td>
                  <td><span className={`badge ${roleBadge(u.role)}`}>{roleLabel(u.role)}</span></td>
                  <td>
                    <span className={`badge ${u.isActive ? 'badge-brand' : ''}`}>
                      {u.isActive ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleToggle(u.id, u.isActive)}
                      disabled={updating === u.id}
                      className="btn btn-sm bg-[#5f27cd] text-white hover:bg-[#4a1eaa]"
                    >
                      {updating === u.id ? '...' : u.isActive ? 'Desactivar' : 'Activar'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-[#9b93b0]">
              <Users className="w-8 h-8 mx-auto mb-3" />
              <p className="font-semibold">No se encontraron usuarios con ese criterio.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
