import { PrimaryButton } from './PrimaryButton';
import { Code2, Cpu, Wrench } from 'lucide-react';

export default function Home() {
  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>Welcome to My Engineering Portfolio</h2>
      <p style={{ color: '#4b5563', marginBottom: '1.5rem', lineHeight: '1.6' }}>
        A professional engineering portfolio foundation built with React, TypeScript, Vite, and modular CSS.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f3f4f6', padding: '0.75rem 1rem', borderRadius: '6px' }}>
          <Code2 size={20} />
          <span>React 19 &amp; TypeScript</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f3f4f6', padding: '0.75rem 1rem', borderRadius: '6px' }}>
          <Cpu size={20} />
          <span>Vite Powered</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f3f4f6', padding: '0.75rem 1rem', borderRadius: '6px' }}>
          <Wrench size={20} />
          <span>Modular CSS</span>
        </div>
      </div>
      <PrimaryButton label="Explore Projects" onClick={() => {}} />
    </main>
  );
}
