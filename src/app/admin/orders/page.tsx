'use client';

import { useState, useEffect, useMemo } from 'react';
import Card from '@/shared/ui/Card';
import Badge from '@/shared/ui/Badge';
import Skeleton from '@/shared/ui/Skeleton';
import Pagination, { usePagination } from '@/shared/ui/Pagination';
import RegionBadge, { IndiaFlagSvg, MalaysiaFlagSvg } from '@/shared/ui/RegionBadge';
import { useToast } from '@/shared/ui/Toast';
import { useDebounce } from '@/hooks/useDebounce';
import { 
  CreditCard, 
  Banknote, 
  Globe, 
  Search, 
  Truck, 
  CheckSquare, 
  Square, 
  ArrowUpDown, 
  CheckCircle2, 
  PackageCheck,
  Send,
  XCircle,
  X
} from 'lucide-react';

function formatOrderPrice(amount: number, orderCurrency?: string) {
  const currencyCode = orderCurrency || 'INR';
  if (currencyCode === 'INR') {
    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
  } else {
    return `RM ${amount.toLocaleString('en-MY', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
}

type SortField = 'date' | 'amount' | 'status';
type SortDirection = 'asc' | 'desc';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState<'all' | 'IN' | 'MY'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 250);

  // Sorting
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  // Bulk Actions
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkLoading, setBulkLoading] = useState(false);

  const { showToast, showConfirm } = useToast();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/admin/orders');
      const data = await res.json();
      if (data.success) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      showToast('Failed to load orders', 'error');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Optimistic UI Update: Updates state immediately, rolls back if API fails
   */
  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    if (newStatus === 'cancelled') {
      const confirmed = await showConfirm({
        title: 'Cancel Order?',
        message: 'Are you sure you want to cancel this order? This will update the customer shipment timeline.',
        confirmLabel: 'Cancel Order',
        isDestructive: true,
      });
      if (!confirmed) return;
    }

    // Capture snapshot for rollback
    const previousOrders = [...orders];

    // 1. Optimistic Update
    setOrders((prev) =>
      prev.map((o) =>
        o.orderId === orderId || o._id === orderId ? { ...o, status: newStatus } : o
      )
    );
    showToast(`Order status updated to ${newStatus}`, 'info');

    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, orderStatus: newStatus }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Server rejected status update');
      }
      showToast(`Order status synced successfully`, 'success');
    } catch (error: any) {
      console.error('Error updating status:', error);
      // Revert optimistic update
      setOrders(previousOrders);
      showToast(error.message || 'Failed to update order status. Reverted.', 'error');
    }
  };

  /**
   * Optimistic Tracking ID Update
   */
  const updateTrackingId = async (orderId: string, trackingId: string) => {
    const previousOrders = [...orders];

    // Optimistic Update
    setOrders((prev) =>
      prev.map((o) =>
        o.orderId === orderId || o._id === orderId ? { ...o, trackingId } : o
      )
    );

    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, trackingId }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Failed to save tracking ID');
      }
      showToast('Tracking ID updated', 'success');
    } catch (error) {
      console.error('Error updating tracking:', error);
      setOrders(previousOrders);
      showToast('Failed to update tracking ID', 'error');
    }
  };

  /**
   * Bulk Status Update for Selected Orders
   */
  const handleBulkStatusChange = async (targetStatus: string) => {
    if (selectedIds.length === 0) return;

    const confirmed = await showConfirm({
      title: `Bulk Update (${selectedIds.length} orders)`,
      message: `Mark all ${selectedIds.length} selected orders as "${targetStatus.toUpperCase()}"?`,
      confirmLabel: 'Apply Status',
      isDestructive: targetStatus === 'cancelled',
    });
    if (!confirmed) return;

    setBulkLoading(true);
    const previousOrders = [...orders];

    // Optimistic batch update
    setOrders((prev) =>
      prev.map((o) => {
        const id = o.orderId || o._id;
        return selectedIds.includes(id) ? { ...o, status: targetStatus } : o;
      })
    );

    try {
      await Promise.all(
        selectedIds.map((orderId) =>
          fetch('/api/admin/orders', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ orderId, orderStatus: targetStatus }),
          })
        )
      );

      showToast(`Successfully updated ${selectedIds.length} orders to ${targetStatus}`, 'success');
      setSelectedIds([]);
    } catch (err) {
      console.error('Bulk update error:', err);
      setOrders(previousOrders);
      showToast('Bulk update encountered an error. Reverted.', 'error');
    } finally {
      setBulkLoading(false);
    }
  };

  const handleToggleSelectAll = (filteredItems: any[]) => {
    const pageIds = filteredItems.map((o) => o.orderId || o._id);
    const allSelected = pageIds.every((id) => selectedIds.includes(id));

    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const handleToggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  // Filtered and Sorted Orders
  const filteredAndSortedOrders = useMemo(() => {
    const result = orders.filter((o: any) => {
      const matchesStatus = filter === 'all' || o.status === filter;
      if (!matchesStatus) return false;

      const isMY = o.currency === 'MYR';
      if (regionFilter === 'IN' && isMY) return false;
      if (regionFilter === 'MY' && !isMY) return false;

      if (!debouncedSearchTerm.trim()) return true;
      const term = debouncedSearchTerm.toLowerCase();
      const id = (o.orderId || o._id || '').toLowerCase();
      const customerName = (o.customer?.name || '').toLowerCase();
      const customerEmail = (o.customer?.email || '').toLowerCase();
      const customerPhone = (o.customer?.phone || '').toLowerCase();
      const tracking = (o.trackingId || '').toLowerCase();
      return (
        id.includes(term) ||
        customerName.includes(term) ||
        customerEmail.includes(term) ||
        customerPhone.includes(term) ||
        tracking.includes(term)
      );
    });

    result.sort((a, b) => {
      if (sortField === 'date') {
        const dateA = new Date(a._createdAt).getTime();
        const dateB = new Date(b._createdAt).getTime();
        return sortDirection === 'asc' ? dateA - dateB : dateB - dateA;
      } else if (sortField === 'amount') {
        const amtA = a.totalAmount || 0;
        const amtB = b.totalAmount || 0;
        return sortDirection === 'asc' ? amtA - amtB : amtB - amtA;
      } else if (sortField === 'status') {
        const statA = a.status || '';
        const statB = b.status || '';
        return sortDirection === 'asc'
          ? statA.localeCompare(statB)
          : statB.localeCompare(statA);
      }
      return 0;
    });

    return result;
  }, [orders, filter, regionFilter, debouncedSearchTerm, sortField, sortDirection]);

  const {
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    paginatedItems: paginatedOrders,
    totalItems,
  } = usePagination({
    items: filteredAndSortedOrders,
    initialPageSize: 10,
  });

  if (loading) {
    return (
      <div className="p-8 space-y-8">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  const statuses = ['all', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'];
  const isAllCurrentPageSelected =
    paginatedOrders.length > 0 &&
    paginatedOrders.every((o) => selectedIds.includes(o.orderId || o._id));

  return (
    <div suppressHydrationWarning className="p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8 bg-zinc-50/40 min-h-screen">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-zinc-200 shadow-xs">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-zinc-900" />
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
              Order Dispatch & Management
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 font-medium">
            Real-time fulfillment tracking for Indian & Malaysian store orders with optimistic updates.
          </p>
        </div>

        {/* Region Filter Buttons */}
        <div className="flex items-center gap-1.5 bg-zinc-100 p-1.5 rounded-xl border border-zinc-200 self-start sm:self-auto">
          <button
            onClick={() => {
              setRegionFilter('all');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all border-none cursor-pointer flex items-center gap-1.5 ${
              regionFilter === 'all'
                ? 'bg-zinc-900 text-white shadow-sm'
                : 'text-zinc-600 hover:text-black bg-transparent'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>All Regions</span>
          </button>
          <button
            onClick={() => {
              setRegionFilter('IN');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all border-none cursor-pointer flex items-center gap-1.5 ${
              regionFilter === 'IN'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-zinc-600 hover:text-black bg-transparent'
            }`}
          >
            <IndiaFlagSvg className="w-4 h-3" />
            <span>India</span>
          </button>
          <button
            onClick={() => {
              setRegionFilter('MY');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all border-none cursor-pointer flex items-center gap-1.5 ${
              regionFilter === 'MY'
                ? 'bg-indigo-700 text-white shadow-sm'
                : 'text-zinc-600 hover:text-black bg-transparent'
            }`}
          >
            <MalaysiaFlagSvg className="w-4 h-3" />
            <span>Malaysia</span>
          </button>
        </div>
      </header>

      {/* Bulk Action Bar (when orders are selected) */}
      {selectedIds.length > 0 && (
        <div className="bg-zinc-900 text-white px-5 py-3.5 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold">
              {selectedIds.length} {selectedIds.length === 1 ? 'order' : 'orders'} selected
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBulkStatusChange('confirmed')}
              disabled={bulkLoading}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Mark Confirmed</span>
            </button>
            <button
              onClick={() => handleBulkStatusChange('shipped')}
              disabled={bulkLoading}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5 text-blue-400" />
              <span>Mark Shipped</span>
            </button>
            <button
              onClick={() => handleBulkStatusChange('delivered')}
              disabled={bulkLoading}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <PackageCheck className="w-3.5 h-3.5 text-purple-400" />
              <span>Mark Delivered</span>
            </button>
            <button
              onClick={() => setSelectedIds([])}
              className="p-1.5 text-white/50 hover:text-white rounded-lg transition-colors ml-2"
              title="Deselect All"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Controls: Filter Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => {
                setFilter(status);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest font-extrabold rounded-xl border transition-all duration-200 whitespace-nowrap cursor-pointer ${
                filter === status
                  ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                  : 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-400'
              }`}
            >
              {status === 'all' ? 'All Statuses' : status.replace(/_/g, ' ')}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-zinc-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search Order ID, customer, phone..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full h-10 pl-10 pr-4 bg-white border border-zinc-200 rounded-xl text-xs font-medium focus:outline-none focus:border-zinc-900 transition-colors shadow-xs"
          />
        </div>
      </div>

      {/* Orders Table */}
      <Card padding="p-0" className="overflow-hidden rounded-2xl border border-zinc-200 shadow-xs bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-100">
                <th className="px-4 py-4 w-10 text-center">
                  <button
                    onClick={() => handleToggleSelectAll(paginatedOrders)}
                    className="text-zinc-400 hover:text-zinc-900 transition-colors"
                  >
                    {isAllCurrentPageSelected ? (
                      <CheckSquare className="w-4 h-4 text-zinc-900" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                </th>
                <th
                  onClick={() => handleSort('date')}
                  className="px-5 py-4 text-[10px] uppercase tracking-widest font-bold text-zinc-500 whitespace-nowrap cursor-pointer hover:text-zinc-900"
                >
                  <div className="flex items-center gap-1">
                    <span>Order / Date</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-5 py-4 text-[10px] uppercase tracking-widest font-bold text-zinc-500 whitespace-nowrap">
                  Region
                </th>
                <th className="px-5 py-4 text-[10px] uppercase tracking-widest font-bold text-zinc-500 whitespace-nowrap">
                  Customer
                </th>
                <th className="px-5 py-4 text-[10px] uppercase tracking-widest font-bold text-zinc-500 whitespace-nowrap">
                  Items
                </th>
                <th
                  onClick={() => handleSort('amount')}
                  className="px-5 py-4 text-[10px] uppercase tracking-widest font-bold text-zinc-500 whitespace-nowrap cursor-pointer hover:text-zinc-900"
                >
                  <div className="flex items-center gap-1">
                    <span>Amount</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-5 py-4 text-[10px] uppercase tracking-widest font-bold text-zinc-500 whitespace-nowrap">
                  Payment
                </th>
                <th
                  onClick={() => handleSort('status')}
                  className="px-5 py-4 text-[10px] uppercase tracking-widest font-bold text-zinc-500 whitespace-nowrap cursor-pointer hover:text-zinc-900"
                >
                  <div className="flex items-center gap-1">
                    <span>Status</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-5 py-4 text-[10px] uppercase tracking-widest font-bold text-zinc-500 whitespace-nowrap">
                  Courier Tracking ID
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {paginatedOrders.map((order: any) => {
                const id = order.orderId || order._id || '';
                const isMY = order.currency === 'MYR';
                const isSelected = selectedIds.includes(id);

                return (
                  <tr
                    key={order._id}
                    className={`transition-colors group ${
                      isSelected ? 'bg-zinc-100/60' : 'hover:bg-zinc-50/80'
                    }`}
                  >
                    <td className="px-4 py-4 text-center">
                      <button
                        onClick={() => handleToggleSelectRow(id)}
                        className="text-zinc-400 hover:text-zinc-900 transition-colors"
                      >
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-zinc-900" />
                        ) : (
                          <Square className="w-4 h-4" />
                        )}
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-xs font-mono font-bold text-zinc-900">#{id.slice(0, 8)}</p>
                      <p className="text-[10px] text-zinc-400 mt-0.5">
                        {new Date(order._createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <RegionBadge region={isMY ? 'MY' : 'IN'} size="sm" />
                    </td>
                    <td className="px-5 py-4">
                      <div className="text-xs font-semibold text-black">{order.customer?.name}</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">{order.customer?.phone}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="space-y-1">
                        {order.items?.map((item: any, i: number) => (
                          <div key={i} className="text-[10px] text-zinc-500 font-medium">
                            {item.productName || item.name} <span className="text-black">×{item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-bold text-black">
                      {formatOrderPrice(order.totalAmount || 0, order.currency)}
                    </td>
                    <td className="px-5 py-4">
                      <Badge
                        variant={order.paymentStatus === 'paid' ? 'success' : 'primary'}
                        className="inline-flex items-center gap-1.5"
                      >
                        {order.paymentType === 'online' ? (
                          <CreditCard className="w-3 h-3" />
                        ) : (
                          <Banknote className="w-3 h-3" />
                        )}
                        <span className="uppercase">{order.paymentStatus}</span>
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <select
                        className="text-[10px] font-bold uppercase bg-white border border-zinc-200 rounded px-2.5 py-1.5 outline-none focus:border-black transition-all cursor-pointer shadow-xs"
                        value={order.status}
                        onChange={(e) => updateOrderStatus(id, e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="packed">Packed</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      <input
                        type="text"
                        placeholder="Add tracking ID"
                        defaultValue={order.trackingId || ''}
                        onBlur={(e) => {
                          if (e.target.value !== (order.trackingId || '')) {
                            updateTrackingId(id, e.target.value);
                          }
                        }}
                        className="text-[10px] font-medium border border-zinc-200 rounded px-3 py-1.5 w-36 focus:border-black outline-none transition-all placeholder:text-zinc-300"
                      />
                    </td>
                  </tr>
                );
              })}
              {filteredAndSortedOrders.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-6 py-24 text-center text-xs text-zinc-400 italic">
                    No orders matching this filter were found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          pageSize={pageSize}
          pageSizeOptions={[10, 20, 50, 100]}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          itemLabel="orders"
        />
      </Card>
    </div>
  );
}
