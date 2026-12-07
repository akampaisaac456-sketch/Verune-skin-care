import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  ShieldCheck, Package, ShoppingBag, TrendingUp, Users, Plus, Edit, Trash2, 
  CheckCircle, Clock, Truck, XCircle, FileText, Lock, Sparkles, AlertTriangle, 
  DollarSign, BarChart3, Receipt, Check
} from 'lucide-react';
import { Product, OrderStatus, Expense } from '../types';

export const AdminDashboard: React.FC = () => {
  const {
    products,
    orders,
    expenses,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    verifyPayment,
    addExpense,
    showToast
  } = useShop();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [activeTab, setActiveTab] = useState<
    'sales' | 'orders' | 'products' | 'inventory' | 'customers' | 'payments' | 'expenses' | 'reports'
  >('sales');

  // Add Product Form State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<'Skincare' | 'Haircare' | 'Body Wellness'>('Skincare');
  const [newSubCategory, setNewSubCategory] = useState('Shea butter');
  const [newPrice, setNewPrice] = useState(45000);
  const [newStock, setNewStock] = useState(50);
  const [newDescription, setNewDescription] = useState('');
  const [newIngredients, setNewIngredients] = useState('');
  const [newDirections, setNewDirections] = useState('');
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1608248597359-f37b427b5d13?auto=format&fit=crop&q=80&w=800');

  // Add Expense Form State
  const [expenseTitle, setExpenseTitle] = useState('');
  const [expenseCategory, setExpenseCategory] = useState('Raw Materials');
  const [expenseAmount, setExpenseAmount] = useState(100000);

  // Invoice modal
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<any | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234' || pin === 'admin') {
      setIsAuthenticated(true);
      showToast('Admin access granted.');
    } else {
      alert('Incorrect Admin PIN. Try 1234');
    }
  };

  const handleCreateProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
      name: newName,
      category: newCategory,
      subCategory: newSubCategory,
      price: Number(newPrice),
      stock: Number(newStock),
      images: [newImage],
      description: newDescription,
      ingredients: newIngredients,
      directions: newDirections,
      benefits: ['Deep hydration', 'Natural botanical extracts', 'Uganda made'],
      sizes: ['250ml', '500ml'],
      isFeatured: true,
      rating: 5.0,
      reviewsCount: 1
    });
    setIsAddModalOpen(false);
    setNewName('');
    setNewDescription('');
  };

  const handleAddExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addExpense({
      title: expenseTitle,
      category: expenseCategory,
      amount: Number(expenseAmount),
      date: new Date().toISOString().split('T')[0]
    });
    setExpenseTitle('');
    setExpenseAmount(100000);
  };

  const totalRevenue = orders.reduce((sum, o) => sum + (o.status !== 'Cancelled' ? o.total : 0), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netProfit = totalRevenue - totalExpenses;
  const pendingOrdersCount = orders.filter(o => o.status === 'Pending payment' || o.status === 'Processing').length;
  const unverifiedPaymentsCount = orders.filter(o => !o.paymentVerified && o.paymentMethod !== 'Cash on Delivery').length;

  const formatUgx = (price: number) => {
    return `UGX ${price.toLocaleString()}`;
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-24">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-[#dad7cd] text-center space-y-6">
          <div className="w-16 h-16 bg-[#344e41] text-[#fefae0] rounded-full flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-8 h-8 text-[#d4af37]" />
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold text-[#344e41]">Admin Authentication</h2>
            <p className="text-xs text-neutral-500 mt-1">Enter administrator PIN to access Varuune business dashboard (Hint: 1234)</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Enter PIN (1234)"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              required
              className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-3 text-center text-lg tracking-widest"
              autoFocus
            />
            <button
              type="submit"
              className="w-full bg-[#344e41] hover:bg-[#283618] text-[#fefae0] py-3.5 rounded-xl font-semibold text-xs transition-colors shadow-md"
            >
              Access Business Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Admin Header */}
      <div className="bg-[#fefae0] text-[#344e41] border border-[#dad7cd] rounded-3xl p-8 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#b8860b] font-semibold flex items-center space-x-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Business Management Portal</span>
          </span>
          <h1 className="text-3xl font-serif font-bold mt-1 text-[#344e41]">Varuune Skincare.co Dashboard</h1>
          <p className="text-xs text-neutral-600 mt-1">Full operational control over sales, inventory, orders, payments, and expenses.</p>
        </div>
        <button
          onClick={() => setIsAuthenticated(false)}
          className="bg-white hover:bg-neutral-100 text-[#344e41] px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors border border-[#344e41]/30 shadow-sm"
        >
          Lock Dashboard
        </button>
      </div>

      {/* Tabs as requested in Image WA0015 */}
      <div className="flex flex-wrap gap-2 border-b border-[#dad7cd] pb-4 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('sales')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'sales' ? 'bg-[#344e41] text-[#fefae0]' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}
        >
          Sales Overview
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2 rounded-xl transition-all relative ${activeTab === 'orders' ? 'bg-[#344e41] text-[#fefae0]' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}
        >
          Orders ({orders.length})
          {pendingOrdersCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {pendingOrdersCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'products' ? 'bg-[#344e41] text-[#fefae0]' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}
        >
          Products ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'inventory' ? 'bg-[#344e41] text-[#fefae0]' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}
        >
          Inventory Stock
        </button>
        <button
          onClick={() => setActiveTab('customers')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'customers' ? 'bg-[#344e41] text-[#fefae0]' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}
        >
          Customers
        </button>
        <button
          onClick={() => setActiveTab('payments')}
          className={`px-4 py-2 rounded-xl transition-all relative ${activeTab === 'payments' ? 'bg-[#344e41] text-[#fefae0]' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}
        >
          Payments Reconcile
          {unverifiedPaymentsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {unverifiedPaymentsCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('expenses')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'expenses' ? 'bg-[#344e41] text-[#fefae0]' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}
        >
          Expenses
        </button>
        <button
          onClick={() => setActiveTab('reports')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'reports' ? 'bg-[#344e41] text-[#fefae0]' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}
        >
          Reports & Profit
        </button>
      </div>

      {/* 1. Sales Overview Tab */}
      {activeTab === 'sales' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#dad7cd] space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Total Revenue</span>
              <div className="text-3xl font-bold text-[#344e41]">{formatUgx(totalRevenue)}</div>
              <p className="text-xs text-emerald-600 font-medium">Daily average: {formatUgx(Math.round(totalRevenue / 7))}</p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#dad7cd] space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Total Business Expenses</span>
              <div className="text-3xl font-bold text-red-600">{formatUgx(totalExpenses)}</div>
              <p className="text-xs text-neutral-500">{expenses.length} recorded expense items</p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#dad7cd] space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Net Profit</span>
              <div className="text-3xl font-bold text-emerald-700">{formatUgx(netProfit)}</div>
              <p className="text-xs text-emerald-600 font-medium">Healthy margin</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#dad7cd] space-y-6">
            <h3 className="font-serif font-bold text-xl text-[#344e41]">Sales & Performance Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-neutral-700 uppercase">Top Selling Launch Products</h4>
                {products.map(p => (
                  <div key={p.id} className="flex items-center justify-between bg-neutral-50 p-4 rounded-2xl border border-neutral-200">
                    <div className="flex items-center space-x-3">
                      <img src={p.images[0]} alt="" className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <span className="font-bold text-xs text-neutral-800 block">{p.name}</span>
                        <span className="text-[10px] text-neutral-400">Stock: {p.stock} units</span>
                      </div>
                    </div>
                    <span className="font-bold text-xs text-[#344e41]">{formatUgx(p.price)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-bold text-neutral-700 uppercase">Quick Actions</h4>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="p-5 bg-[#344e41] text-[#fefae0] rounded-2xl text-xs font-semibold flex flex-col items-center justify-center space-y-2 shadow-md hover:bg-[#283618]"
                  >
                    <Plus className="w-6 h-6 text-[#d4af37]" />
                    <span>Add New Product</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="p-5 bg-amber-50 text-amber-900 rounded-2xl text-xs font-semibold flex flex-col items-center justify-center space-y-2 shadow-md border border-amber-200 hover:bg-amber-100"
                  >
                    <ShoppingBag className="w-6 h-6 text-amber-600" />
                    <span>Manage Orders ({orders.length})</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Orders Tab */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <h3 className="font-serif font-bold text-xl text-[#344e41]">Customer Orders Management</h3>

          <div className="bg-white rounded-3xl shadow-sm border border-[#dad7cd] overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500">
                <tr>
                  <th className="p-4">Order ID & Date</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Total (UGX)</th>
                  <th className="p-4">Payment</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-neutral-50">
                    <td className="p-4">
                      <span className="font-bold text-[#344e41] block">{order.id}</span>
                      <span className="text-[10px] text-neutral-400">{new Date(order.createdAt).toLocaleDateString()}</span>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-neutral-800 block">{order.customerName}</span>
                      <span className="text-[10px] text-neutral-500">{order.phone}</span>
                    </td>
                    <td className="p-4 text-neutral-600">{order.district} ({order.address})</td>
                    <td className="p-4 font-bold text-[#344e41]">{formatUgx(order.total)}</td>
                    <td className="p-4">
                      <span className="block text-neutral-800 font-semibold">{order.paymentMethod}</span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full inline-block mt-0.5 ${
                        order.paymentVerified ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {order.paymentVerified ? 'Verified' : 'Pending Verification'}
                      </span>
                    </td>
                    <td className="p-4">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                        className="bg-neutral-100 border border-neutral-300 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#344e41]"
                      >
                        <option value="Pending payment">Pending payment</option>
                        <option value="Payment confirmed">Payment confirmed</option>
                        <option value="Processing">Processing</option>
                        <option value="Dispatched">Dispatched</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => setSelectedInvoiceOrder(order)}
                        className="bg-neutral-100 hover:bg-neutral-200 text-[#344e41] p-2 rounded-xl text-xs font-semibold flex items-center space-x-1 ml-auto"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Invoice</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. Products Tab */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-xl text-[#344e41]">Product Catalog Management</h3>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-[#344e41] hover:bg-[#283618] text-[#fefae0] px-5 py-2.5 rounded-xl text-xs font-semibold shadow-md flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4 text-[#d4af37]" />
              <span>Add New Product</span>
            </button>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-[#dad7cd] overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500">
                <tr>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price (UGX)</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {products.map(product => (
                  <tr key={product.id} className="hover:bg-neutral-50">
                    <td className="p-4 flex items-center space-x-3">
                      <img src={product.images[0]} alt="" className="w-12 h-12 rounded-xl object-cover border" />
                      <div>
                        <span className="font-bold text-neutral-800 block">{product.name}</span>
                        <span className="text-[10px] text-neutral-400">{product.subCategory}</span>
                      </div>
                    </td>
                    <td className="p-4 font-medium text-[#588157]">{product.category}</td>
                    <td className="p-4 font-semibold text-neutral-800">{formatUgx(product.price)}</td>
                    <td className="p-4 font-bold text-[#344e41]">{product.stock} units</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. Inventory Tab */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <h3 className="font-serif font-bold text-xl text-[#344e41]">Inventory Stock & Alerts</h3>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#dad7cd] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl">
                <span className="text-xs text-emerald-800 font-semibold">In Stock Items</span>
                <div className="text-2xl font-bold text-emerald-900">
                  {products.filter(p => p.stock > 20).length} Products
                </div>
              </div>
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl">
                <span className="text-xs text-amber-800 font-semibold">Low Stock Alerts (&lt; 40)</span>
                <div className="text-2xl font-bold text-amber-900">
                  {products.filter(p => p.stock <= 40).length} Products
                </div>
              </div>
              <div className="bg-red-50 border border-red-200 p-4 rounded-2xl">
                <span className="text-xs text-red-800 font-semibold">Out of Stock</span>
                <div className="text-2xl font-bold text-red-900">
                  {products.filter(p => p.stock === 0).length} Products
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {products.map(p => (
                <div key={p.id} className="flex items-center justify-between p-4 bg-neutral-50 rounded-2xl border border-neutral-200">
                  <div className="flex items-center space-x-3">
                    <img src={p.images[0]} alt="" className="w-10 h-10 object-cover rounded-xl" />
                    <div>
                      <span className="font-bold text-xs text-neutral-800 block">{p.name}</span>
                      <span className="text-[10px] text-neutral-500">Category: {p.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                      p.stock > 30 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {p.stock} units in stock
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. Customers Tab */}
      {activeTab === 'customers' && (
        <div className="space-y-6">
          <h3 className="font-serif font-bold text-xl text-[#344e41]">Customer Directory & History</h3>
          <div className="bg-white rounded-3xl shadow-sm border border-[#dad7cd] overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500">
                <tr>
                  <th className="p-4">Customer Name</th>
                  <th className="p-4">Phone Number</th>
                  <th className="p-4">District / Location</th>
                  <th className="p-4">Total Orders</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {orders.map((ord, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50">
                    <td className="p-4 font-bold text-neutral-800">{ord.customerName}</td>
                    <td className="p-4 text-neutral-600">{ord.phone}</td>
                    <td className="p-4 text-neutral-600">{ord.district} ({ord.address})</td>
                    <td className="p-4 font-semibold text-[#344e41]">1 Order Recorded</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6. Payments Reconcile Tab */}
      {activeTab === 'payments' && (
        <div className="space-y-6">
          <h3 className="font-serif font-bold text-xl text-[#344e41]">Payment Verification & Reconciliation</h3>
          <div className="bg-white rounded-3xl shadow-sm border border-[#dad7cd] overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Payment Method</th>
                  <th className="p-4">Reference</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Verification Status</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-neutral-50">
                    <td className="p-4 font-bold text-[#344e41]">{order.id}</td>
                    <td className="p-4 font-medium text-neutral-800">{order.customerName}</td>
                    <td className="p-4 text-neutral-600">{order.paymentMethod}</td>
                    <td className="p-4 font-mono text-neutral-500">{order.paymentReference || 'N/A (COD)'}</td>
                    <td className="p-4 font-bold text-neutral-800">{formatUgx(order.total)}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        order.paymentVerified ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {order.paymentVerified ? 'Verified & Reconciled' : 'Awaiting Confirmation'}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {!order.paymentVerified && (
                        <button
                          onClick={() => verifyPayment(order.id)}
                          className="bg-[#344e41] text-white px-3 py-1.5 rounded-xl text-[10px] font-semibold hover:bg-[#283618]"
                        >
                          Verify Payment
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 7. Expenses Tab */}
      {activeTab === 'expenses' && (
        <div className="space-y-6">
          <h3 className="font-serif font-bold text-xl text-[#344e41]">Business Expense Management</h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#dad7cd] space-y-4">
              <h4 className="font-bold text-xs text-[#344e41] uppercase tracking-wider">Record New Expense</h4>
              <form onSubmit={handleAddExpenseSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold mb-1">Expense Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Shea Butter Raw Supply"
                    value={expenseTitle}
                    onChange={(e) => setExpenseTitle(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select
                    value={expenseCategory}
                    onChange={(e) => setExpenseCategory(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2"
                  >
                    <option value="Raw Materials">Raw Materials</option>
                    <option value="Logistics">Logistics & Delivery</option>
                    <option value="Packaging">Packaging</option>
                    <option value="Marketing">Marketing & Ads</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Amount (UGX) *</label>
                  <input
                    type="number"
                    required
                    value={expenseAmount}
                    onChange={(e) => setExpenseAmount(Number(e.target.value))}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#344e41] text-[#fefae0] py-3 rounded-xl font-semibold mt-2"
                >
                  Record Expense
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-[#dad7cd] overflow-hidden">
              <h4 className="font-bold text-xs text-[#344e41] uppercase tracking-wider mb-4">Expense Records</h4>
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500">
                  <tr>
                    <th className="p-3">Title</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Date</th>
                    <th className="p-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {expenses.map(exp => (
                    <tr key={exp.id} className="hover:bg-neutral-50">
                      <td className="p-3 font-bold text-neutral-800">{exp.title}</td>
                      <td className="p-3 text-[#588157] font-medium">{exp.category}</td>
                      <td className="p-3 text-neutral-500">{exp.date}</td>
                      <td className="p-3 text-right font-bold text-red-600">{formatUgx(exp.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 8. Reports Tab */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <h3 className="font-serif font-bold text-xl text-[#344e41]">Sales, Profit & Stock Reports</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-neutral-200 space-y-2">
              <span className="text-xs uppercase font-semibold text-neutral-400">Gross Revenue</span>
              <div className="text-2xl font-bold text-[#344e41]">{formatUgx(totalRevenue)}</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-neutral-200 space-y-2">
              <span className="text-xs uppercase font-semibold text-neutral-400">Total Expenses</span>
              <div className="text-2xl font-bold text-red-600">{formatUgx(totalExpenses)}</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-neutral-200 space-y-2">
              <span className="text-xs uppercase font-semibold text-neutral-400">Net Business Profit</span>
              <div className="text-2xl font-bold text-emerald-700">{formatUgx(netProfit)}</div>
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-lg text-[#344e41]">Add New Varuune Product</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-neutral-400 hover:text-neutral-700">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProductSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Varuune Hair Growth Oil"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2"
                  >
                    <option value="Skincare">Skincare</option>
                    <option value="Haircare">Haircare</option>
                    <option value="Body Wellness">Body Wellness</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Sub-Category</label>
                  <input
                    type="text"
                    value={newSubCategory}
                    onChange={(e) => setNewSubCategory(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Price (UGX) *</label>
                  <input
                    type="number"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={newStock}
                    onChange={(e) => setNewStock(Number(e.target.value))}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Image URL</label>
                <input
                  type="text"
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#344e41] text-[#fefae0] py-3 rounded-xl font-semibold mt-2"
              >
                Save Product
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Invoice Modal */}
      {selectedInvoiceOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <h3 className="font-serif font-bold text-xl text-[#344e41]">VARUUNE SKINCARE.CO</h3>
                <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Official Sales Invoice / Receipt</p>
              </div>
              <button onClick={() => setSelectedInvoiceOrder(null)} className="text-neutral-400 hover:text-neutral-700">
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span>Order ID: <strong className="text-[#344e41]">{selectedInvoiceOrder.id}</strong></span>
                <span>Date: {new Date(selectedInvoiceOrder.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="bg-neutral-50 p-3 rounded-xl space-y-1">
                <p><strong>Customer:</strong> {selectedInvoiceOrder.customerName}</p>
                <p><strong>Phone:</strong> {selectedInvoiceOrder.phone}</p>
                <p><strong>Location:</strong> {selectedInvoiceOrder.address}, {selectedInvoiceOrder.district}</p>
              </div>

              <div className="border-t border-b py-2 space-y-1">
                {selectedInvoiceOrder.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between">
                    <span>{item.product.name} ({item.selectedSize}) x {item.quantity}</span>
                    <span>{formatUgx(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1 text-right font-bold text-sm text-[#344e41]">
                <p>Total: {formatUgx(selectedInvoiceOrder.total)}</p>
                <p className="text-xs text-emerald-600 font-normal">Payment: {selectedInvoiceOrder.paymentMethod} ({selectedInvoiceOrder.status})</p>
              </div>
            </div>

            <button
              onClick={() => {
                window.print();
              }}
              className="w-full bg-[#344e41] text-[#fefae0] py-3 rounded-xl font-semibold text-xs"
            >
              Print / Download Receipt
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
