export default function StoreCard({ store, onRate }) {
  return <div className="store-card"><div className="store-top"><div><h3>{store.name}</h3><p>{store.address}</p></div><span className="rating-pill">★ {Number(store.average_rating).toFixed(1)}</span></div><div className="store-rating"><span>{store.rating_count} ratings</span><label>Your rating</label><select value={store.user_rating || ''} onChange={(e) => onRate(store.id, Number(e.target.value))}><option value="">Rate</option>{[1,2,3,4,5].map((num) => <option value={num} key={num}>{num}</option>)}</select></div></div>;
}
