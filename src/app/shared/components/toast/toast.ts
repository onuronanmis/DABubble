import { Component, computed, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast';

/** Shows the current message of the `ToastService`. */
@Component({
  host: {
    role: 'status',
  },
  selector: 'app-toast',
  styleUrl: './toast.scss',
  templateUrl: './toast.html',
})
export class Toast {
  protected readonly toastService = inject(ToastService);
  protected readonly iconMask = computed(() => `url(img/icons/${this.toastService.icon()}.svg)`);
}
