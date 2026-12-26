/** The avatars a user can choose from. Each name matches a file in `img/avatars`. */
export type AvatarName =
  | 'elias-neumann'
  | 'elise-roth'
  | 'frederik-beck'
  | 'noah-braun'
  | 'sofia-mueller'
  | 'steffen-hoffmann';

/** The public profile of a user. */
export interface Profile {
  id: string;
  name: string;
  /** Empty for guests. */
  email: string | null;
  avatar: AvatarName;
  created_at: string;
}
