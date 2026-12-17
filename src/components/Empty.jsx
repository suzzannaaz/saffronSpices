import { Link } from 'react-router-dom';
export default function Empty({ icon:Icon, title, text }) {
  return <div className="empty"><span><Icon size={52} strokeWidth={1.3}/></span><h2>{title}</h2><p>{text}</p><Link className="btn" to="/menu">Browse menu</Link></div>;
}
