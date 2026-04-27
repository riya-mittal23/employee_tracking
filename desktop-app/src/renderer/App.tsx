import React, { useState, useEffect } from 'react';

function App() {
  const [version, setVersion] = useState<string>('Loading...');

  useEffect(() => {
    // @ts-ignore
    window.electronAPI.getAppVersion().then((v: string) => setVersion(v));
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-4">Employee Tracker</h1>
      <p className="text-xl">Desktop App Version: {version}</p>
      <div className="mt-8 p-6 bg-gray-800 rounded-lg shadow-xl">
        <p className="text-gray-400">Time tracking engine is being initialized...</p>
      </div>
    </div>
  );
}

export default App;
