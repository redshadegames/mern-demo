interface HeaderProps {
  onReset: () => void;
}

export function Header({ onReset }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">MERN Stack Demo</h1>
            <p className="text-blue-100 text-sm mt-1">
              Task Manager by{' '}
              <a
                href="https://portfolio.redshadegames.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
              >
                Joshua Jenks
              </a>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://portfolio.redshadegames.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              View Portfolio
            </a>
            <button
              onClick={onReset}
              className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
