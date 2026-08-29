import axios from "axios";
import { useEffect, useState } from "react";

const RepoList = ({ username }) => {
    const [repo, setRepo] = useState([]);

    const getRepo = async () => {
        try {
            const repoData = await axios.get(
                `https://api.github.com/users/${username}/repos`
            );

            setRepo(repoData.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (username) {
            getRepo();
        }
    }, [username]);

    return (
        <div>
            {/* Heading */}
            <div className="mb-5">
                <h2 className="text-2xl font-bold text-gray-900">
                    {username}'s Repositories
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Public repositories from @{username}
                </p>
            </div>

            {/* Repository Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {repo.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <h3 className="text-lg font-semibold text-blue-600">
                                {item.name}
                            </h3>

                            <span className="rounded-full border border-gray-200 px-2.5 py-1 text-xs text-gray-500">
                                Public
                            </span>
                        </div>

                        <p className="mt-3 text-sm leading-6 text-gray-600">
                            {item.description ||
                                "No description available"}
                        </p>

                        {/* Repo Info */}
                        <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-500">
                            {item.language && (
                                <span>
                                    🟡 {item.language}
                                </span>
                            )}

                            <span>
                                ⭐ {item.stargazers_count}
                            </span>

                            <span>
                                🍴 {item.forks_count}
                            </span>
                        </div>

                        {/* Updated */}
                        <p className="mt-4 text-xs text-gray-400">
                            Updated{" "}
                            {new Date(
                                item.updated_at
                            ).toLocaleDateString()}
                        </p>

                        {/* Button */}
                        <a
                            href={item.html_url}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 inline-block rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700"
                        >
                            View Repository
                        </a>
                    </div>
                ))}
            </div>

            {repo.length === 0 && (
                <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
                    <p className="text-gray-500">
                        No public repositories found.
                    </p>
                </div>
            )}
        </div>
    );
};

export default RepoList;