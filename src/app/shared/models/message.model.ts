/** A message in a channel or in a direct chat. */
export interface Message {
  id: number;
  /** Empty if the account of the author was deleted. */
  author_id: string | null;
  /** Empty for messages in a direct chat. */
  channel_id: number | null;
  /** Empty for messages in a channel. */
  conversation_id: number | null;
  /** The message this one replies to. Empty outside of threads. */
  parent_id: number | null;
  content: string;
  created_at: string;
  /** Empty if the message was never edited. */
  edited_at: string | null;
}
