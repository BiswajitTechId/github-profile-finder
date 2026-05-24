import { useEffect, useState } from "react";
import axios from "axios";

import ProfileCard from "./components/ProfileCard";
import RepoCard from "./components/RepoCard";
import Loader from "./components/Loader";
import SearchHistory from "./components/SearchHistory";

export default function App() {
  const [username, setUsername] = useState("");
  const [debouncedUsername, setDebouncedUsername] = useState("");

  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("history")) || []
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedUsername(username);
    }, 600);

    return () => clearTimeout(timer);
  }, [username]);

  const fetchGitHubProfile = async (searchUser) => {
    if (!searchUser) return;

    try {
      setLoading(true);
      setError("");

      const userResponse = await axios.get(
        `https://api.github.com/users/${searchUser}`
      );

      const repoResponse = await axios.get(
        `https://api.github.com/users/${searchUser}/repos?sort=updated`
      );

      setUser(userResponse.data);

      const sortedRepos = repoResponse.data.sort(
        (a, b) => b.stargazers_count - a.stargazers_count
      );

      setRepos(sortedRepos);

      const updatedHistory = [
        searchUser,
        ...history.filter((item) => item !== searchUser),
      ].slice(0, 5);

      setHistory(updatedHistory);

      localStorage.setItem(
        "history",
        JSON.stringify(updatedHistory)
      );
    } catch (err) {
      setError("GitHub user not found");
      setUser(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (debouncedUsername.trim()) {
      fetchGitHubProfile(debouncedUsername);
    }
  }, [debouncedUsername]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">

      {/* Main Content */}
      <main className="flex-grow px-4 py-10">
        <div className="max-w-7xl mx-auto">

          <h1 className="text-5xl font-bold text-center mb-8">
            GitHub Profile Finder
          </h1>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <input
              type="text"
              placeholder="Enter GitHub username..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-slate-900 px-5 py-3 rounded-xl outline-none w-full md:w-[500px]"
            />

            <button
              onClick={() => fetchGitHubProfile(username)}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl"
            >
              Search
            </button>
          </div>

          {history.length > 0 && (
            <div className="mt-6">
              <SearchHistory
                history={history}
                onSelect={(item) => {
                  setUsername(item);
                  fetchGitHubProfile(item);
                }}
                clearHistory={() => {
                  setHistory([]);
                  localStorage.removeItem("history");
                }}
              />
            </div>
          )}

          {loading && <Loader />}

          {error && (
            <div className="text-center text-red-500 mt-8">
              {error}
            </div>
          )}

          {user && (
            <div className="mt-10">
              <ProfileCard user={user} />

              <h2 className="text-3xl font-bold mt-12 mb-6">
                Top Repositories
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {repos.map((repo) => (
                  <RepoCard key={repo.id} repo={repo} />
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 text-center text-gray-400">

        <p className="text-sm">
          © 2026 GitHub Profile Finder. All rights reserved. -- Biswajit
        </p>

        <div className="flex justify-center gap-6 mt-4 flex-wrap">

          <a
            href="mailto:biswajitpanda0104@example.com"
            className="hover:text-blue-400 transition"
          >
            📧 biswajit@gmail.com
          </a>

          <a
            href="https://github.com/BiswajitTechId"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/biswajit-panda-47591523a/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400 transition"
          >
            LinkedIn
          </a>

        </div>
      </footer>

    </div>
  );
}