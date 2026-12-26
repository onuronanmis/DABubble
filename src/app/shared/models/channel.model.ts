/** A channel in which all members can write. */
export interface Channel {
  id: number;
  name: string;
  description: string;
  /** Empty if the account of the creator was deleted. */
  created_by: string | null;
  created_at: string;
}

/** The membership of a user in a channel. */
export interface ChannelMember {
  channel_id: number;
  user_id: string;
  joined_at: string;
}
