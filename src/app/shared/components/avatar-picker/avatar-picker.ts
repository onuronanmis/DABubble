import { Component, model } from '@angular/core';
import { AVATAR_NAMES } from '../../models/avatars.data';
import { AvatarName } from '../../models/profile.model';

/** Lets the user choose one of the avatars. */
@Component({
  selector: 'app-avatar-picker',
  styleUrl: './avatar-picker.scss',
  templateUrl: './avatar-picker.html',
})
export class AvatarPicker {
  /** The chosen avatar, or `null` if none is chosen yet. */
  readonly selectedAvatar = model<AvatarName | null>(null);
  protected readonly avatarNames = AVATAR_NAMES;
}
