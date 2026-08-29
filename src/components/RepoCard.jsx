const RepoCard = ({ data }) => {
    return (
        <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            {/* Avatar */}
            <div className="flex justify-center">
                <img
                    src={data.avatar_url}
                    alt={data.login}
                    className="h-28 w-28 rounded-full border-4 border-gray-100"
                />
            </div>

            {/* Name */}
            <div className="mt-5 text-center">
                <h2 className="text-2xl font-bold text-gray-900">
                    {data.name || data.login}
                </h2>

                <p className="mt-1 text-gray-500">
                    @{data.login}
                </p>
            </div>

            {/* Bio */}
            {data.bio && (
                <p className="mt-5 text-center text-sm leading-6 text-gray-600">
                    {data.bio}
                </p>
            )}

            {/* Location */}
            {data.location && (
                <div className="mt-4 flex justify-center gap-2 text-sm text-gray-600">
                    <span>📍</span>
                    <span>{data.location}</span>
                </div>
            )}

            {/* Stats */}
            <div className="mt-6 grid grid-cols-3 border-y border-gray-200 py-5">
                <div className="text-center">
                    <p className="text-xl font-bold text-gray-900">
                        {data.public_repos}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                        Repositories
                    </p>
                </div>

                <div className="border-x border-gray-200 text-center">
                    <p className="text-xl font-bold text-gray-900">
                        {data.followers}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                        Followers
                    </p>
                </div>

                <div className="text-center">
                    <p className="text-xl font-bold text-gray-900">
                        {data.following}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                        Following
                    </p>
                </div>
            </div>

            {/* GitHub */}
            <a
                href={data.html_url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 block rounded-xl bg-gray-900 py-3 text-center text-sm font-semibold text-white transition hover:bg-gray-700"
            >
                View GitHub Profile
            </a>
        </div>
    );
};

export default RepoCard;