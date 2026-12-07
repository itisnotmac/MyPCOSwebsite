import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import UserAvatar from "@/components/UserAvatar";
import UserBadge from "@/components/UserBadge";
import FriendActions from "@/components/FriendActions";

// Directory of members so people can find each other and add friends.
export default function MembersList() {
  const { user } = useAuth();
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(false);
  const [cursor, setCursor] = useState(null);

  const fetchPage = (term, c) => {
    const query = { user_id: { $ne: user.id } };
    if (term.trim()) query.display_name = { $regex: term.trim(), $options: "i" };
    const opts = { sort: "-created_date", limit: 24 };
    if (c) opts.cursor = c;
    return base44.entities.Profile.filter(query, opts);
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetchPage(search, null);
        setMembers(res.items || []);
        setHasMore(!!res.has_more);
        setCursor(res.next_cursor || null);
      } catch {
        setMembers([]);
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const loadMore = async () => {
    if (!hasMore) return;
    const res = await fetchPage(search, cursor);
    setMembers((prev) => [...prev, ...(res.items || [])]);
    setHasMore(!!res.has_more);
    setCursor(res.next_cursor || null);
  };

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find a member…"
            className="pl-9"
          />
        </div>
        <p className="text-sm text-muted-foreground">
          Send a friend request to start messaging privately.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : members.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card py-16 text-center">
          <p className="font-medium text-foreground">No members found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {search ? "Try a different name." : "Members appear here once they set up their profile."}
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {members.map((m) => (
            <div key={m.id} className="rounded-2xl border border-border bg-card p-4">
              <div className="flex items-start gap-3">
                <Link to={`/member/${m.user_id}`}>
                  <UserAvatar name={m.display_name} src={m.avatar_url} isAdmin={!!m.is_admin} className="h-11 w-11" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    to={`/member/${m.user_id}`}
                    className="block truncate font-semibold text-foreground hover:text-primary"
                  >
                    {m.display_name}
                  </Link>
                  <UserBadge
                    loginStreak={m.login_streak}
                    answerCount={m.answer_count}
                    selectedBadge={m.selected_badge}
                    isAdmin={!!m.is_admin}
                    className="mt-0.5 block"
                  />
                  {m.bio && <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{m.bio}</p>}
                </div>
              </div>
              <FriendActions targetUserId={m.user_id} targetName={m.display_name} className="mt-3" />
            </div>
          ))}
          {hasMore && (
            <div className="flex justify-center pt-2 sm:col-span-2">
              <Button variant="outline" onClick={loadMore}>
                Load more
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}