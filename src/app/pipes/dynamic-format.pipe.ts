import { Pipe, type PipeTransform } from '@angular/core';
import { formatCell, type FormattedCell } from '../utils/dynamic-format';
import type { UiFormat } from '../models/dynamic-response';

@Pipe({
  name: 'dynamicFormat',
  standalone: true,
  pure: true,
})
export class DynamicFormatPipe implements PipeTransform {
  transform(value: unknown, uiFormat: UiFormat): FormattedCell {
    return formatCell(value, uiFormat);
  }
}

