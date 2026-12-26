import { Component, computed, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { map, startWith, switchMap } from 'rxjs';

/** A round form field with an icon and space for an error message below. */
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-input-field',
  styleUrl: './input-field.scss',
  templateUrl: './input-field.html',
})
export class InputField {
  readonly control = input.required<FormControl<string>>();
  readonly inputId = input.required<string>();
  /** The name of the field, shown as placeholder and read by screen readers. */
  readonly label = input.required<string>();
  /** The file name of the icon in `img/icons`, without its ending. */
  readonly icon = input('');
  readonly type = input<'text' | 'password'>('text');
  /** The keyboard that opens on mobile devices. */
  readonly keyboard = input<'text' | 'email'>('text');
  readonly autocomplete = input('off');
  /** The messages for the errors of the control, by the name of the error. */
  readonly errorMessages = input<Record<string, string>>({});

  /** The errors of the control, or `null` until the user has left the field once. */
  private readonly visibleErrors = toSignal(
    toObservable(this.control).pipe(
      switchMap((control) =>
        control.events.pipe(
          startWith(null),
          map(() => (control.touched ? control.errors : null)),
        ),
      ),
    ),
    { initialValue: null },
  );

  /** The message for the first error, or an empty string if there is none. */
  protected readonly errorMessage = computed(() => {
    const [errorName] = Object.keys(this.visibleErrors() ?? {});
    return this.errorMessages()[errorName] ?? '';
  });
  protected readonly errorId = computed(() => `${this.inputId()}-error`);
  protected readonly iconMask = computed(() => `url(img/icons/${this.icon()}.svg)`);
}
