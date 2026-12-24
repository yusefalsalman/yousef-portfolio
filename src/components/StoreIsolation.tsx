import { useState } from 'react';
import { motion } from 'framer-motion';

const STORES = ['Coffee shop', 'Bookstore', 'Bike shop'];
const ROWS = [
  { product: 'Espresso beans', store: 0 },
  { product: 'Desert atlas', store: 1 },
  { product: 'Road helmet', store: 2 },
  { product: 'Cold brew kit', store: 0 },
  { product: 'Inner tube', store: 2 },
  { product: 'Poetry set', store: 1 },
];

export default function StoreIsolation() {
  const [store, setStore] = useState(0);
  return (
    <div className="isolation">
      <p>Sign in as a store, and see which rows of the shared table it gets.</p>
      <div className="store-buttons">
        {STORES.map((name, i) => (
          <button key={name} type="button" aria-pressed={store === i} onClick={() => setStore(i)}>{name}</button>
        ))}
      </div>
      <ul>
        {ROWS.map((row) => {
          const mine = row.store === store;
          return (
            <motion.li
              key={row.product}
              className={mine ? 'mine' : ''}
              animate={{ x: mine ? 0 : 18, opacity: mine ? 1 : 0.72 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            >
              <span>{mine ? row.product : 'Hidden'}</span>
              <span>{mine ? STORES[row.store] : 'Another store'}</span>
            </motion.li>
          );
        })}
      </ul>
      <small>Sample products.</small>
    </div>
  );
}
