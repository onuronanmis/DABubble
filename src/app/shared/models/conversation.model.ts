/** A direct chat between two users. Both ids are the same in a chat with oneself. */
export interface Conversation {
  id: number;
  user_one_id: string;
  user_two_id: string;
  created_at: string;
}
