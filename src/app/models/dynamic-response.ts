export type UiFormat = 'text' | 'currency' | 'date' | 'badge';
export type FilterType = 'number' | 'date' | 'text';

export interface DynamicResponse {
  reportTitle: string;
  metadata: {
    columns: Array<{ key: string; label: string; ui_format: UiFormat }>;
    filters: Array<{ param: string; label: string; type: FilterType }>;
  };
  data: any[];
}

