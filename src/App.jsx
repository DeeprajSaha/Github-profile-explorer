import axios from "axios";
import { useEffect, useState } from "react";
import RepoCard from "./components/RepoCard";
import RepoList from "./components/RepoList";
import SearchBox from "./components/SearchBox";

const App = () => {
    const [username, setUsername] = useState("");
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    const getUser = async () => {
        try {
            setLoading(true);

            const userData = await axios.get(
                `https://api.github.com/users/${username}`
            );

            setUser(userData.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getUser();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <div className="border-b border-gray-200 bg-white">
                <div className="mx-auto max-w-6xl px-6 py-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        GitHub Explorer
                    </h1>

                    <p className="mt-1 text-gray-500">
                        Search and explore GitHub profiles and repositories
                    </p>

                    <SearchBox
                        username={username}
                        setUsername={setUsername}
                        getUser={getUser}
                    />
                </div>
            </div>

            {/* Content */}
            <main className="mx-auto max-w-6xl px-6 py-8">
                {loading && (
                    <div className="flex justify-center py-16">
                        <p className="text-lg font-medium text-gray-500">
                            Loading...
                        </p>
                    </div>
                )}

                {!loading && user && (
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_1fr]">
                        <RepoCard data={user} />

                        <RepoList username={user.login} />
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;