import { useState } from 'react';
import { getProductRating } from '../utils/reviews';
import { inr, type DemoProfile, type Product, type ProductReview } from '../types';

interface AccountProps {
  profile: DemoProfile | null;
  onClose: () => void;
  onSignIn: (profile: DemoProfile) => void;
  onSignOut: () => void;
}

export function AccountModal({ profile, onClose, onSignIn, onSignOut }: AccountProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSignIn({ name: name.trim(), email: email.trim().toLowerCase() });
  };

  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Demo account">
      <div className="modal account-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close account" type="button">✕</button>
        <h2>{profile ? `Welcome, ${profile.name}` : '👤 Your SmartMarket profile'}</h2>
        <p className="modal-sub">
          Demo profile only. Your details stay in this browser; this is not secure authentication.
        </p>
        {profile ? (
          <div className="account-details">
            <p><b>Name</b><span>{profile.name}</span></p>
            <p><b>Email</b><span>{profile.email}</span></p>
            <button className="btn btn-outline full" type="button" onClick={onSignOut}>Sign out</button>
          </div>
        ) : (
          <form className="sell-form" onSubmit={submit}>
            <label>
              Your name
              <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required maxLength={60} />
            </label>
            <label>
              Email
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required maxLength={254} />
            </label>
            <button className="btn btn-primary btn-lg" type="submit">Continue as demo profile →</button>
          </form>
        )}
      </div>
    </div>
  );
}

interface CompareProps {
  products: Product[];
  reviews: ProductReview[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

export function CompareModal({ products, reviews, onClose, onRemove }: CompareProps) {
  const rows: { label: string; value: (product: Product) => string }[] = [
    { label: 'Price', value: (product) => inr(product.price) },
    { label: 'Rating', value: (product) => {
      const { rating, count } = getProductRating(product, reviews);
      return `${rating} / 5 (${count.toLocaleString('en-IN')} ratings)`;
    } },
    { label: 'Category', value: (product) => product.category },
    { label: 'Condition', value: (product) => product.condition },
    { label: 'Availability', value: (product) => product.stock > 0 ? `${product.stock} in stock` : 'Out of stock' },
    { label: 'Seller', value: (product) => product.sellerName },
    { label: 'Location', value: (product) => product.location },
  ];

  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Compare products">
      <div className="modal compare-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close comparison" type="button">✕</button>
        <h2>⇄ Compare products</h2>
        <p className="modal-sub">Compare up to four items side by side.</p>
        <div className="compare-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Details</th>
                {products.map((product) => (
                  <th scope="col" key={product.id}>
                    <img src={product.imageUrl} alt="" />
                    <span>{product.title}</span>
                    <button className="clear" type="button" onClick={() => onRemove(product.id)}>Remove</button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {products.map((product) => <td key={product.id}>{row.value(product)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
