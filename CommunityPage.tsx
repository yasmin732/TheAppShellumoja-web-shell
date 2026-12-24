import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Community } from "../components/CommunityCard";

export function CommunityPage() {
  const { id } = useParams<{ id: string }>();
  const [community, setCommunity] = useState<Community | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setCommunity(null);
      setError("A community ID was not provided.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function loadCommunity() {
      try {
        setLoading(true);
        setError("");
        setCommunity(null);

        const response = await fetch(`/api/communities/${encodeURIComponent(id)}`, {
          signal: controller.signal,
        });
        if (response.status === 404) return;
        if (!response.ok) {
          throw new Error(`Could not load this community (${response.status}).`);
        }

        const data: unknown = await response.json();
        const result = data && typeof data === "object" && "community" in data
          ? data.community
          : data;
        if (!result || typeof result !== "object" || !("name" in result)) {
          throw new Error("The community API returned an unexpected response.");
        }
        setCommunity(result as Community);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message || "Something went wrong while loading this community.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadCommunity();
    return () => controller.abort();
  }, [id]);

  if (loading) return <p className="status-message" role="status">Loading community…</p>;
  if (error) return <p className="error-message" role="alert">{error}</p>;

  if (!community) {
    return (
      <section className="empty-state">
        <h1>Community not found</h1>
        <p>This community may have been removed or the link may be incorrect.</p>
        <Link className="text-link" to="/communities">Back to communities</Link>
      </section>
    );
  }

  return (
    <article className="detail-panel">
      <Link className="text-link back-link" to="/communities">← All communities</Link>
      <p className="eyebrow">Community details</p>
      <h1>{community.name}</h1>
      {community.slug && <p className="community-slug">/{community.slug}</p>}
      <p className="detail-description">
        {community.description || "No description has been added to this community yet."}
      </p>
    </article>
  );
}
