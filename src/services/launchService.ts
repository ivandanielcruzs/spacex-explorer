import { client } from "../lib/apolloClient";
import { GET_LAUNCHES, GET_LAUNCH_BY_ID } from "../graphql/queries";
import type { LaunchDetail, LaunchListItem } from "../types/spacex";

interface GetLaunchesResponse {
  launchesPast: LaunchListItem[];
}

interface GetLaunchByIdResponse {
  launch: LaunchDetail;
}

export async function fetchLaunches(
  limit: number,
  offset: number,
  year?: string
): Promise<LaunchListItem[]> {
  const { data } = await client.query<GetLaunchesResponse>({
    query: GET_LAUNCHES,
    variables: { limit, offset },
    fetchPolicy: "no-cache",
  });

  const rows = data.launchesPast;

  if (!year) return rows;

  const filtered = rows.filter((l) => {
    const launchYear = new Date(l.launch_date_utc).getFullYear().toString();
    return launchYear === year;
  });

  return filtered;
}

export async function fetchLaunchById(id: string): Promise<LaunchDetail> {
  const { data } = await client.query<GetLaunchByIdResponse>({
    query: GET_LAUNCH_BY_ID,
    variables: { id },
    fetchPolicy: "no-cache",
  });
  return data.launch;
}
