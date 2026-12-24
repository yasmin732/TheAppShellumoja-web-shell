import { useEffect, useMemo, useState } from "react";
import { CommunityCard, type Community } from "../components/CommunityCard";

export function CommunitiesPage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCommunities() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/communities", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Could not load communities (${response.status}).`);
        }

        const data: unknown = await response.json();
        let list: unknown = data;
        if (!Array.isArray(data) && data && typeof data === "object" && "items" in data) {
          list = data.items;
        }
        if (!Array.isArray(list)) {
          throw new Error("The communities API returned an unexpected response.");
        }
        setCommunities(list as Community[]);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message || "Something went wrong while loading communities.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadCommunities();
    return () => controller.abort();
  }, []);

  const filteredCommunities = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return communities;

    return communities.filter((community) =>
      [community.name, community.slug, community.description]
        .filter((value): value is string => typeof value === "string")
        .some((value) => value.toLowerCase().includes(query)),
    );
  }, [communities, search]);

  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">Discover and connect</p>
        <h1>Communities</h1>
        <p className="intro-text">
          Find a community, explore what it is about, and connect with people who share your interests.
        </p>
      </div>

      <form className="search-form" role="search" onSubmit={(event) => event.preventDefault()}>
        <label className="sr-only" htmlFor="community-search">Search communities</label>
        <input
          id="community-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name, slug, or description"
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="status-message" role="status">Loading communities…</p>}
      {error && <p className="error-message" role="alert">{error}</p>}

      {!loading && !error && filteredCommunities.length === 0 && (
        <div className="empty-state">
          <h2>No communities found</h2>
          <p>{search ? "Try a different search term." : "There are no communities to display yet."}</p>
        </div>
      )}

      {!loading && !error && filteredCommunities.length > 0 && (
        <div className="community-grid">
          {filteredCommunities.map((community, index) => (
            <CommunityCard
              key={community.id ?? community._id ?? community.slug ?? `${community.name}-${index}`}
              community={community}
            />
          ))}
        </div>
      )}
    </section>
  );
}
