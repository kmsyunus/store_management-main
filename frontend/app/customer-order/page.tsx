'use client';

import { useEffect, useState } from 'react';

type Slide = 'add' | 'list';

export default function CustomerOrderPage() {
  const [slide, setSlide] = useState<Slide>('add');
  const [orders, setOrders] = useState<any[]>([]);

  // contoh fetch list order
  useEffect(() => {
    if (slide === 'list') {
      fetch('http://localhost:3001/customer-orders')
        .then(res => res.json())
        .then(res => setOrders(res.data || []));
    }
  }, [slide]);

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <button onClick={() => setSlide('add')}>➕ Add Order</button>
        <button onClick={() => setSlide('list')}>📋 Order List</button>
      </div>

      {/* SLIDER */}
      <div style={styles.sliderWrapper}>
        <div
          style={{
            ...styles.slider,
            transform: slide === 'add' ? 'translateX(0%)' : 'translateX(-100%)',
          }}
        >
          {/* SLIDE ADD */}
          <div style={styles.slide}>
            <AddOrderForm onSuccess={() => setSlide('list')} />
          </div>

          {/* SLIDE LIST */}
          <div style={styles.slide}>
            <OrderList orders={orders} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= ADD ORDER ================= */

function AddOrderForm({ onSuccess }: { onSuccess: () => void }) {
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);

    const payload = {
      customer_id: 1,
      warehouse_id: 1,
      payment_method_id: 1,
      order_date: '2026-01-01',
      payment: 500000,
      items: [
        {
          stuff_id: 1,
          imei_1: '967525007395959',
          imei_2: '802010162659232',
          sn: '',
          barcode: '',
        },
      ],
      discounts: [],
    };

    const res = await fetch('http://localhost:3001/customer-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
      },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (res.ok) {
      alert('Order berhasil');
      onSuccess();
    } else {
      const err = await res.json();
      alert(err.message || 'Gagal');
    }
  };

  return (
    <div>
      <h2>Add Customer Order</h2>
      <p>Form disederhanakan (bisa kamu pecah jadi component nanti)</p>

      <button onClick={submit} disabled={loading}>
        {loading ? 'Saving...' : 'Submit Order'}
      </button>
    </div>
  );
}

/* ================= ORDER LIST ================= */

function OrderList({ orders }: { orders: any[] }) {
  return (
    <div>
      <h2>Customer Orders</h2>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Payment</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.order_id}>
              <td>{o.order_id}</td>
              <td>{o.customer_name}</td>
              <td>{o.payment}</td>
              <td>{o.order_date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ================= STYLES ================= */

const styles: Record<string, React.CSSProperties> = {
  page: {
    padding: 16,
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    gap: 8,
    marginBottom: 16,
  },
  sliderWrapper: {
    width: '100%',
    overflow: 'hidden',
  },
  slider: {
    display: 'flex',
    width: '200%',
    transition: 'transform 0.4s ease',
  },
  slide: {
    width: '100%',
    padding: 16,
  },
};
