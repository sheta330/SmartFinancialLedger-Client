import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import type { DynamicResponse } from '../../models/dynamic-response';
import { DynamicFormatPipe } from '../../pipes/dynamic-format.pipe';

@Component({
  selector: 'app-dynamic-grid',
  standalone: true,
  imports: [NgClass, DynamicFormatPipe],
  templateUrl: './dynamic-grid.component.html',
})
export class DynamicGridComponent {
  @Input() response: DynamicResponse | null = null;
}

