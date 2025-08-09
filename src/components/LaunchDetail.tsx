import { useEffect, useState } from "react";
import { fetchLaunchById } from "../services/launchService";
import type { LaunchDetail } from "../types/spacex";
import { useNavigate, useParams } from "react-router-dom";


export default function LaunchDetail() {
  const { id } = useParams<{ id: string }>();
  const [launch, setLaunch] = useState<LaunchDetail>();
  const navigate = useNavigate();


  useEffect(() => {
    if (id) {
      fetchLaunchById(id).then(setLaunch);
    }
  }, [id]);

  if (!launch) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded"
      >
        ← Back
      </button>
      <h2 className="text-2xl font-bold">{launch.mission_name}</h2>
      <p>{new Date(launch.launch_date_utc).toLocaleDateString()}</p>
      <p>Status: {launch.launch_success ? "Success" : "Failed"}</p>
      <p>{launch.details}</p>
      <p>Rocket: {launch.rocket.rocket_name} - {launch.rocket.rocket_type}</p>
      {launch.links.video_link && (
        <iframe
          className="w-full aspect-video mt-4"
          src={launch.links.video_link.replace("watch?v=", "embed/")}
        />
      )}
    </div>
  );
}
