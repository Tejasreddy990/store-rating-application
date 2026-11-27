import { useEffect, useState } from 'react';
import api from '../services/api';
import StoreCard from '../components/StoreCard';
export default function StoreList() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('name');
  const [order, setOrder] = useState('asc');
  const [message, setMessage] = useState('');
  const load = async () => {
    try { const { data } = await api.get('/stores', { params: { search, sort, order } }); setStores(data); }
    catch (error) { setMessage(error.response?.data?.message || 'Could not load stores'); }
  };
  useEffect(() => { load(); }, [search, sort, order]);
  const rate = async (id, rating) => {
    if (!rating) return;
    try { await api.put(`/ratings/${id}`, { rating }); setMessage('Your rating has been saved'); load(); }
    catch (error) { setMessage(error.response?.data?.message || 'Could not save rating'); }
  };
  return <main className="page"><div className="page-heading"><div><div className="eyebrow">Discover</div><h1>Stores</h1><p className="muted">Browse stores and share your rating.</p></div></div><div className="filter-row"><input placeholder="Search by store name or address" value={search} onChange={e => setSearch(e.target.value)} /><select value={sort} onChange={e => setSort(e.target.value)}><option value="name">Sort by name</option><option value="address">Sort by address</option></select><button className="button outline" onClick={() => setOrder(order === 'asc' ? 'desc' : 'asc')}>{order === 'asc' ? 'Ascending' : 'Descending'}</button></div>{message && <p className="notice">{message}</p>}<div className="store-grid">{stores.map(store => <StoreCard key={store.id} store={store} onRate={rate} />)}</div>{!stores.length && <div className="empty">No stores found.</div>}</main>;
}
