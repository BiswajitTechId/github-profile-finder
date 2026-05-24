import { motion } from "framer-motion";

export default function RepoCard({ repo }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-slate-800 p-4 rounded-xl shadow-lg"
    >
      <h3 className="text-lg font-bold mb-2">{repo.name}</h3>

      <p className="text-gray-400 text-sm mb-3">
        {repo.description || "No description"}
      </p>

      <div className="flex justify-between text-sm text-gray-300">
        <span>⭐ {repo.stargazers_count}</span>
        <span>🍴 {repo.forks_count}</span>
      </div>

      <a
        href={repo.html_url}
        target="_blank"
        rel="noreferrer"
        className="inline-block mt-3 text-blue-400 hover:underline"
      >
        View Repository
      </a>
    </motion.div>
  );
}