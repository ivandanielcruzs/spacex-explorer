import { gql } from "@apollo/client";

export const GET_LAUNCHES = gql`
  query GetLaunches($limit: Int!, $offset: Int) {
    launchesPast(
      limit: $limit
      offset: $offset
      sort: "launch_date_utc"
      order: "desc"
    ) {
      id
      mission_name
      launch_date_utc
      launch_success
      rocket {
        rocket_name
      }
      links {
        video_link
        mission_patch_small
      }
    }
  }
`;

export const GET_LAUNCH_BY_ID = gql`
  query GetLaunchById($id: ID!) {
    launch(id: $id) {
      id
      mission_name
      launch_date_utc
      launch_success
      details
      rocket {
        rocket_name
        rocket_type
      }
      links {
        video_link
        mission_patch
        mission_patch_small
      }
    }
  }
`;
