'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const BASE_URL = 'http://localhost:3001';

export default function KasirPage() {
  const router = useRouter();
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('access_token')
      : null;

  // ================= STATE DROPDOWN =================
  const [customers, setCustomers] = useState<any[]>([]);
  const [warehouses, setWarehouses] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [discounts, setDiscounts] = useState<any[]>([]);

  const [customerId, setCustomerId] = useState<number | ''>('');
  const [warehouseId, setWarehouseId] = useState<number | ''>('');
  const [paymentId, setPaymentId] = useState<number | ''>('');
  const [discountId, setDiscountId] = useState<number | ''>('');

  // ================= STATE TRANSAKSI =================
  const [scan, setScan] = useState('');
  const [items, setItems] = useState<any[]>([]);
  const [message, setMessage] = useState('');

  // ================= LOAD DROPDOWN =================
  useEffect(() => {
    if (!token) {
      router.push('/login');
      return;
    }

    const loadDropdown = async () => {
      const res = await fetch(`${BASE_URL}/customer-order`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        localStorage.removeItem('access_token');
        router.push('/login');
        return;
      }

      const json = await res.json();
      const payload = json.data;

      // 🔥 FIX MAPPING SESUAI RESPONSE API
      setCustomers(payload.customer ?? []);
      setWarehouses(payload.warehouse ?? []);
      setPayments(payload.payment_method ?? []);
      setDiscounts(payload.order_discount ?? []);
    };

    loadDropdown();
  }, [router, token]);

  // ================= SCAN BARANG =================
  const handleScan = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;

    if (!warehouseId) {
      setMessage('Pilih warehouse terlebih dahulu');
      return;
    }

    const res = await fetch(`${BASE_URL}/imei-sn?identifier=${scan}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const json = await res.json();
    const item = json.data?.[0];

    if (!item) return setMessage('Barang tidak ditemukan');

    if (item.stock_status !== 'ready')
      return setMessage('Barang sudah terjual / tidak tersedia');

    const selectedWarehouse = warehouses.find(w => w.warehouse_id === warehouseId);

    const itemWarehouse = warehouses.find(
      w =>
        w.warehouse_name.trim().toLowerCase() ===
        item.warehouse_name.trim().toLowerCase()
    );

    if (!itemWarehouse || itemWarehouse.warehouse_id !== selectedWarehouse?.warehouse_id)
      return setMessage('Barang tidak berada di warehouse yang dipilih');

    if (items.some(i => i.stuff_information_id === item.stuff_information_id))
      return setMessage('Barang sudah ditambahkan');

    setItems(prev => [...prev, item]);
    setScan('');
    setMessage('');
  };



  const removeItem = (id: number) => {
    setItems(items.filter(i => i.stuff_information_id !== id));
  };

  // ================= RENDER =================
  return (
    <div className="p-6 space-y-5">
      <h1 className="text-2xl font-bold">Kasir</h1>

      {message && (
        <div className="bg-red-100 text-red-600 p-2 rounded">
          {message}
        </div>
      )}

      {/* ================= FORM HEADER ================= */}
      <div className="grid grid-cols-4 gap-3">
        {/* CUSTOMER */}
        <select
          value={customerId}
          onChange={e => setCustomerId(Number(e.target.value))}
          className="input"
        >
          <option value="">Pilih Customer</option>
          {customers.map(c => (
            <option key={c.customer_id} value={c.customer_id}>
              {c.customer_name}
            </option>
          ))}
        </select>

        {/* WAREHOUSE */}
        <select
          value={warehouseId}
          onChange={e => setWarehouseId(Number(e.target.value))}
          className="input"
        >
          <option value="">Pilih Warehouse</option>
          {warehouses.map(w => (
            <option key={w.warehouse_id} value={w.warehouse_id}>
              {w.warehouse_name}
            </option>
          ))}
        </select>

        {/* PAYMENT */}
        <select
          value={paymentId}
          onChange={e => setPaymentId(Number(e.target.value))}
          className="input"
        >
          <option value="">Pilih Payment</option>
          {payments.map(p => (
            <option
              key={p.payment_method_id}
              value={p.payment_method_id}
            >
              {p.payment_method_name}
            </option>
          ))}
        </select>

        {/* DISCOUNT */}
        <select
          value={discountId}
          onChange={e => setDiscountId(Number(e.target.value))}
          className="input"
        >
          <option value="">Pilih Discount</option>
          {discounts.map(d => (
            <option key={d.discount_id} value={d.discount_id}>
              {d.discount_name}
            </option>
          ))}
        </select>
      </div>

      {/* ================= SCAN INPUT ================= */}
      <input
        className="input w-full"
        placeholder="Scan / input SN / IMEI / Barcode"
        value={scan}
        onChange={e => setScan(e.target.value)}
        onKeyDown={handleScan}
      />

      {/* ================= TABEL BARANG ================= */}
      <table className="w-full border rounded">
        <thead className="bg-surface">
          <tr>
            <th className="p-2 text-left">Nama Barang</th>
            <th className="p-2 text-left">IMEI 1</th>
            <th className="p-2 text-left">IMEI 2</th>
            <th className="p-2 text-left">SN</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td colSpan={5} className="p-4 text-center text-gray-400">
                Belum ada barang
              </td>
            </tr>
          )}

          {items.map(i => (
            <tr key={i.stuff_information_id} className="border-t">
              <td className="p-2">{i.stuff_name}</td>
              <td className="p-2 font-mono">{i.imei_1}</td>
              <td className="p-2 font-mono">{i.imei_2}</td>
              <td className="p-2 font-mono">{i.sn || '-'}</td>
              <td className="p-2">
                <button
                  onClick={() => removeItem(i.stuff_information_id)}
                  className="text-red-500"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
