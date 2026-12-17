import { money } from '../context/store';
export default function PriceSummary({ subtotal, delivery, discount, total }) {
  return <dl className="panel summary">
    <div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
    <div><dt>Delivery fee</dt><dd>{delivery?money(delivery):'Free'}</dd></div>
    <div><dt>Discount</dt><dd>−{money(discount)}</dd></div>
    <div className="total"><dt>Total</dt><dd>{money(total)}</dd></div>
  </dl>;
}
