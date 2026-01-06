import dynamic from "next/dynamic";

const RemoteWidget = dynamic(
    async () => {
        try {
            const mod = await import("remoteApp/Widget");
            return mod.default;
        } catch (e) {
            console.error("Failed to load remoteApp/Widget:", e);
            return () => (
                <pre style={{ whiteSpace: "pre-wrap" }}>
          Failed to load remote widget:
                    {"\n"}
                    {String(e)}
        </pre>
            );
        }
    },
    { ssr: false, loading: () => <p>Loading remote widget...</p> }
);

export default function Home() {
    return (
        <main style={{ padding: 20 }}>
            <h1>Next.js Host</h1>
            <RemoteWidget />
        </main>
    );
}
