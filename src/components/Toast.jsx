import { CircleCheck } from 'lucide-react';
import { useStore } from '../context/store';
export default function Toast() {
  const { toast } = useStore();
  return <div role="status">{toast && <div className="toast"><CircleCheck size={18}/>{toast}</div>}</div>;
}
