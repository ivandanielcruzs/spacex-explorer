import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchLaunches } from "../services/launchService";
import { getFavorites, toggleFavorite } from "../services/favoritesService";
import type { LaunchListItem } from "../types/spacex";


export default function LaunchList() {
  const [launches, setLaunches] = useState<LaunchListItem[]>([]);
  const [page, setPage] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const [filterYear, setFilterYear] = useState<string | null>(null);
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const [itemsPerPage, setItemsPerPage] = useState<number>(10);
  const [availableYears, setAvailableYears] = useState<string[]>([]);
  const [yearLoading, setYearLoading] = useState<boolean>(false);

  const navigate = useNavigate();

    useEffect(() => {
    setLoading(true);
    setYearLoading(true);

    fetchLaunches(itemsPerPage, page * itemsPerPage, filterYear ?? undefined)
      .then((data) => {
        const favorites = getFavorites();
        setFavoriteIds(favorites);

        const visible = favoritesOnly
          ? data.filter((l) => favorites.includes(l.id))
          : data;

        setLaunches(visible);

        const years = Array.from(
          new Set(
            visible.map((l) => new Date(l.launch_date_utc).getFullYear().toString())
          )
        ).sort((a, b) => Number(b) - Number(a));

        setAvailableYears(years);
      })
      .finally(() => {
        setLoading(false);
        setYearLoading(false);
      });
  }, [page, filterYear, favoritesOnly, itemsPerPage]);


  useEffect(() => {
    setFilterYear(null);
    setPage(0);
  }, [favoritesOnly]);

  const hasData = useMemo<boolean>(() => launches.length > 0, [launches]);

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <div className="flex flex-wrap gap-4 mb-6 items-center justify-center">
        {yearLoading ? (
          <span className="text-gray-500">Loading years...</span>
        ) : (
          <select
            value={filterYear ?? ""}
            onChange={(e) => setFilterYear(e.target.value || null)}
            className="border p-2 rounded"
          >
            <option value="">All years</option>
            {availableYears.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        )}

        <select
          value={itemsPerPage}
          onChange={(e) => {
            const val = Number(e.target.value);
            setItemsPerPage(val);
            setPage(0);
          }}
          className="border p-2 rounded"
        >
          {[5, 10, 20, 50].map((v) => (
            <option key={v} value={v}>
              {v} per page
            </option>
          ))}
        </select>

        <button
          onClick={() => setFavoritesOnly((prev) => !prev)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {favoritesOnly ? "Show All" : "Show Favorites"}
        </button>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : !hasData ? (
        <p className="text-center text-gray-500">No launches found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 px-4">
          {launches.map((launch) => {
            const isFav = favoriteIds.includes(launch.id);
            return (
              <div
                key={launch.id}
                className="relative bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition cursor-pointer flex flex-col items-center text-center border border-gray-200 hover:ring-2 hover:ring-blue-200"
                onClick={() => navigate(`/launch/${launch.id}`)}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const updated = toggleFavorite(launch.id);
                    setFavoriteIds(updated);
                  }}
                  className="absolute top-2 right-2 text-yellow-400 text-xl"
                  aria-label={isFav ? "Remove favorite" : "Add favorite"}
                  title="Toggle Favorite"
                >
                  {isFav ? "★" : "☆"}
                </button>

                {launch.links.mission_patch_small && (
                  <img
                    src={launch.links.mission_patch_small}
                    alt={launch.mission_name}
                    className="w-20 h-20 object-contain mb-3"
                    loading="lazy"
                  />
                )}

                <h2 className="text-xl font-semibold text-gray-800 mb-1">{launch.mission_name}</h2>
                <p className="text-sm text-gray-500 mb-1">
                  {new Date(launch.launch_date_utc).toLocaleDateString()}
                </p>
                <p className="text-sm">🚀 {launch.rocket.rocket_name}</p>
                {launch.links.video_link && (
                  <a
                    href={launch.links.video_link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 underline text-sm mt-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    ▶️ Watch
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="flex justify-between items-center mt-8 px-4">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 0))}
          disabled={page === 0}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="text-sm text-gray-600">Page {page + 1}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
