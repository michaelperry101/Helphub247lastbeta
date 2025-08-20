import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h1>HelpHub 24/7</h1>
      <p>Your AI-powered helpline, always here when you need us.</p>
      <nav>
        <Link href="/carys">Chat with Carys</Link> |{" "}
        <Link href="/terms">Terms</Link> |{" "}
        <Link href="/privacy">Privacy</Link>
      </nav>
    </div>
  );
}
