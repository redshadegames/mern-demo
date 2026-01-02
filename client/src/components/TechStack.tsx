const technologies = [
  { name: 'React 18', category: 'Frontend', color: 'bg-cyan-500' },
  { name: 'TypeScript', category: 'Language', color: 'bg-blue-600' },
  { name: 'Vite', category: 'Build Tool', color: 'bg-purple-500' },
  { name: 'Tailwind CSS', category: 'Styling', color: 'bg-teal-500' },
  { name: 'Express.js', category: 'Backend', color: 'bg-gray-700' },
  { name: 'Node.js', category: 'Runtime', color: 'bg-green-600' },
  { name: 'REST API', category: 'Architecture', color: 'bg-orange-500' },
  { name: 'Nginx', category: 'Deployment', color: 'bg-green-700' },
];

export function TechStack() {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Tech Stack</h2>
      <div className="flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className={`${tech.color} text-white px-3 py-1 rounded-full text-sm font-medium`}
            title={tech.category}
          >
            {tech.name}
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Skills Demonstrated</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>RESTful API with CRUD operations</li>
          <li>React hooks & state management</li>
          <li>TypeScript on frontend & backend</li>
          <li>Responsive Tailwind CSS styling</li>
          <li>Production deployment with Nginx</li>
        </ul>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-2">About the Developer</h3>
        <p className="text-sm text-gray-600">
          Full-stack engineer with 20 years of experience. Primary stack: React/TypeScript + Laravel/PHP.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a
            href="https://portfolio.redshadegames.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:underline"
          >
            Portfolio
          </a>
          <span className="text-gray-300">|</span>
          <a
            href="https://www.linkedin.com/in/joshua-j-762910266/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:underline"
          >
            LinkedIn
          </a>
          <span className="text-gray-300">|</span>
          <a
            href="https://redshadegames.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:underline"
          >
            Red Shade Games
          </a>
        </div>
      </div>
    </div>
  );
}
