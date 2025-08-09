export interface LaunchLinks {
  video_link: string | null;
  mission_patch_small?: string | null;
  mission_patch?: string | null;
}

export interface LaunchRocket {
  rocket_name: string;
  rocket_type?: string;
}

export interface LaunchListItem {
  id: string;
  mission_name: string;
  launch_date_utc: string;
  rocket: LaunchRocket;
  links: LaunchLinks;
  launch_success?: boolean | null;
}

export interface LaunchDetail extends LaunchListItem {
  details: string | null;
  launch_success: boolean | null;
  rocket: Required<LaunchRocket>;
  links: Required<Pick<LaunchLinks, "video_link" | "mission_patch">> & {
    mission_patch_small?: string | null;
  };
}
