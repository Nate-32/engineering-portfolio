import { Briefcase } from 'lucide-react';

export default function Header() {
  return (
    <header style={{ background: '#111827', color: '#fff', padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <Briefcase size={24} />
      <h1 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Engineering Portfolio</h1>
    </header>
  );
}
