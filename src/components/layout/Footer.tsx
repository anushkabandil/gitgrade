export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 py-6 text-center text-xs text-gray-400 dark:text-gray-600">
      <p>
        GitGrade · Uses the public{' '}
        <a
          href="https://docs.github.com/en/rest"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          GitHub REST API
        </a>
        {' '}· Only public data is analyzed · Add{' '}
        <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">GITHUB_TOKEN</code>
        {' '}to raise rate limits
      </p>
    </footer>
  );
}
