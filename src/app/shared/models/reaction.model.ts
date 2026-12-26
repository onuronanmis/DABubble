/** The reaction of a user to a message. */
export interface Reaction {
  message_id: number;
  user_id: string;
  emoji: string;
  created_at: string;
}
