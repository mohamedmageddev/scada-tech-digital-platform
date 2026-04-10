import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Ticket, FileText, ShoppingCart, Plus } from 'lucide-react';
import { MOCK_ORDERS, MOCK_TICKETS, TRANSLATIONS } from '../constants';
import { Language, Ticket as TicketType } from '../types';

interface DashboardProps {
  lang: Language;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ lang, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'tickets' | 'orders'>('overview');
  const t = TRANSLATIONS[lang].dashboard;
  const tStatus = TRANSLATIONS[lang].status;
  const isRTL = lang === 'ar';

  const chartData = [
    { name: 'Jan', amount: 400 },
    { name: 'Feb', amount: 300 },
    { name: 'Mar', amount: 600 },
    { name: 'Apr', amount: 800 },
    { name: 'May', amount: 500 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
      case 'closed': return 'bg-green-100 text-green-800';
      case 'pending':
      case 'open': return 'bg-yellow-100 text-yellow-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const SidebarItem = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
        activeTab === id 
          ? 'bg-blue-50 text-blue-700' 
          : 'text-gray-600 hover:bg-gray-50'
      }`}
    >
      <Icon className="h-5 w-5" />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold">
                  JS
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">John Smith</h3>
                  <p className="text-xs text-gray-500">Acme Corp</p>
                </div>
              </div>
              
              <nav className="space-y-1">
                <SidebarItem id="overview" label={t.overview} icon={FileText} />
                <SidebarItem id="tickets" label={t.tickets} icon={Ticket} />
                <SidebarItem id="orders" label={t.orders} icon={ShoppingCart} />
              </nav>

              <div className="mt-8 pt-8 border-t border-gray-100">
                 <button onClick={onLogout} className="text-red-600 text-sm font-medium hover:text-red-700 w-full text-left px-4">
                    {TRANSLATIONS[lang].nav.logout}
                 </button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-sm mb-1">{t.activeServices}</p>
                    <h3 className="text-3xl font-bold text-gray-900">4</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-sm mb-1">{t.newTicket}</p>
                    <h3 className="text-3xl font-bold text-orange-500">2</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-sm mb-1">{t.totalSpend}</p>
                    <h3 className="text-3xl font-bold text-blue-600">$3,450</h3>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-80">
                  <h3 className="font-bold text-gray-900 mb-6">Spend Analysis</h3>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Bar dataKey="amount" fill="#2563eb" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Tickets Tab */}
            {activeTab === 'tickets' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <h2 className="text-lg font-bold text-gray-900">{t.tickets}</h2>
                  <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    {t.newTicket}
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                      <tr>
                        <th className="px-6 py-3">ID</th>
                        <th className="px-6 py-3">Category</th>
                        <th className="px-6 py-3">Priority</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_TICKETS.map((ticket) => (
                        <tr key={ticket.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                          <td className="px-6 py-4 font-medium text-gray-900">{ticket.id}</td>
                          <td className="px-6 py-4 capitalize">{ticket.category}</td>
                          <td className="px-6 py-4 capitalize">{ticket.priority}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(ticket.status)}`}>
                              {tStatus[ticket.status] || ticket.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-500">{ticket.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

             {/* Orders Tab */}
             {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-lg font-bold text-gray-900">{t.orders}</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                      <tr>
                        <th className="px-6 py-3">Order ID</th>
                        <th className="px-6 py-3">Service</th>
                        <th className="px-6 py-3">Amount</th>
                        <th className="px-6 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_ORDERS.map((order) => (
                        <tr key={order.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                          <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                          <td className="px-6 py-4">{order.serviceName}</td>
                          <td className="px-6 py-4">${order.amount}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                              {tStatus[order.status] || order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;