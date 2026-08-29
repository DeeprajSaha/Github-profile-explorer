const SearchBox = ({ username, setUsername, getUser }) => {
    return (
        <div className="mt-6 flex w-full gap-3">
            <input
                type="text"
                placeholder="Search GitHub username..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        getUser();
                    }
                }}
                className="flex-1 rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-2 focus:ring-gray-200"
            />

            <button
                onClick={getUser}
                className="rounded-xl bg-gray-900 px-7 py-3 font-semibold text-white transition hover:bg-gray-700"
            >
                Search
            </button>
        </div>
    );
};

export default SearchBox;