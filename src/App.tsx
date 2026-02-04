import ReleaseForm from './components/ReleaseForm';

function App() {
  return (
    <div className="App animate-in">
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Model Release Form</h1>
        <p style={{ color: 'var(--text-muted)' }}>Transport Services, Inc.</p>
      </header>
      <main>
        <ReleaseForm />
      </main>
      <footer style={{ marginTop: '4rem', textAlign: 'center', opacity: 0.5, fontSize: '0.8rem' }}>
        &copy; {new Date().getFullYear()} Transport Services, Inc. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
