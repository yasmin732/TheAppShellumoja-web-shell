import { Link } from "react-router-dom";

export interface Community {
  id?: string;
  _id?: string;
  name: string;
  slug?: string;
  description?: string;
}

interface CommunityCardProps {
  community: Community;
}

export function CommunityCard({ community }: CommunityCardProps) {
  const communityId = community.id ?? community._id;

  return (
    <article className="community-card">
      <div>
        <h2>{community.name}</h2>
        {community.slug && <p className="community-slug">/{community.slug}</p>}
        <p className="community-description">
          {community.description || "No description has been added yet."}
        </p>
      </div>

      {communityId ? (
        <Link className="text-link" to={`/communities/${encodeURIComponent(communityId)}`}>
          View community <span aria-hidden="true">→</span>
        </Link>
      ) : (
        <span className="muted-text">Community ID unavailable</span>
      )}
    </article>
  );
}
