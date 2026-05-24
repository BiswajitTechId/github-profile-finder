import { motion } from "framer-motion";

export default function ProfileCard({ user }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-900 rounded-2xl p-6 shadow-2xl"
    >
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-40 h-40 rounded-full border-4 border-blue-500"
        />

        <div className="flex-1">
          <h1 className="text-3xl font-bold">
            {user.name || user.login}
          </h1>

          <p className="text-gray-400 mt-2">@{user.login}</p>

          <p className="mt-4 text-gray-300">
            {user.bio || "No bio available"}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-slate-800 p-3 rounded-xl text-center">
              <h3 className="font-bold text-xl">{user.followers}</h3>
              <p className="text-sm text-gray-400">Followers</p>
            </div>

            <div className="bg-slate-800 p-3 rounded-xl text-center">
              <h3 className="font-bold text-xl">{user.following}</h3>
              <p className="text-sm text-gray-400">Following</p>
            </div>

            <div className="bg-slate-800 p-3 rounded-xl text-center">
              <h3 className="font-bold text-xl">{user.public_repos}</h3>
              <p className="text-sm text-gray-400">Repos</p>
            </div>

            <div className="bg-slate-800 p-3 rounded-xl text-center">
              <h3 className="font-bold text-xl">{user.public_gists}</h3>
              <p className="text-sm text-gray-400">Gists</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-4">
            {user.location && (
              <span className="bg-slate-800 px-3 py-1 rounded-full">
                📍 {user.location}
              </span>
            )}

            {user.company && (
              <span className="bg-slate-800 px-3 py-1 rounded-full">
                🏢 {user.company}
              </span>
            )}
          </div>

          <a
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl"
          >
            Visit GitHub Profile
          </a>
        </div>
      </div>
    </motion.div>
  );
}