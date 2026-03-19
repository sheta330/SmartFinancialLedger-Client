import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import type { DynamicResponse } from '../models/dynamic-response';
import type { DynamicDataService, DynamicFilters } from './dynamic-data.service';

type MockPromptKind = 'sales' | 'suppliers' | 'generic';

function detectPromptKind(prompt: string): MockPromptKind {
  const p = prompt.toLowerCase();
  if (p.includes('supplier') || p.includes('vendor')) return 'suppliers';
  if (p.includes('sale') || p.includes('invoice') || p.includes('revenue')) return 'sales';
  return 'generic';
}

function buildResponse(kind: MockPromptKind): DynamicResponse {
  if (kind === 'suppliers') {
    return {
      reportTitle: 'Supplier Performance',
      metadata: {
        columns: [
          { key: 'supplierId', label: 'Supplier ID', ui_format: 'text' },
          { key: 'supplierName', label: 'Supplier', ui_format: 'text' },
          { key: 'openBalance', label: 'Open Balance', ui_format: 'currency' },
          { key: 'dueDate', label: 'Due Date', ui_format: 'date' },
          { key: 'riskStatus', label: 'Risk Status', ui_format: 'badge' },
        ],
        filters: [
          { param: 'minBalance', label: 'Min Balance', type: 'number' },
          { param: 'risk', label: 'Risk', type: 'text' },
          { param: 'dueOnOrBefore', label: 'Due On Or Before', type: 'date' },
        ],
      },
      data: [
        {
          supplierId: 'SUP-001',
          supplierName: 'Delta Supplies',
          openBalance: 125000.5,
          dueDate: '2026-04-10',
          riskStatus: 'Success',
        },
        {
          supplierId: 'SUP-014',
          supplierName: 'Nile Industrial',
          openBalance: 98050,
          dueDate: '2026-03-25',
          riskStatus: 'Overdue',
        },
        {
          supplierId: 'SUP-033',
          supplierName: 'Cairo Wholesale',
          openBalance: 44000,
          dueDate: '2026-04-22',
          riskStatus: 'Pending',
        },
      ],
    };
  }

  if (kind === 'sales') {
    return {
      reportTitle: 'Sales & Collections',
      metadata: {
        columns: [
          { key: 'invoiceNo', label: 'Invoice', ui_format: 'text' },
          { key: 'customer', label: 'Customer', ui_format: 'text' },
          { key: 'amount', label: 'Amount', ui_format: 'currency' },
          { key: 'invoiceDate', label: 'Invoice Date', ui_format: 'date' },
          { key: 'collectionStatus', label: 'Collection Status', ui_format: 'badge' },
        ],
        filters: [
          { param: 'minAmount', label: 'Min Amount', type: 'number' },
          { param: 'collection', label: 'Collection', type: 'text' },
          { param: 'fromDate', label: 'From Date', type: 'date' },
        ],
      },
      data: [
        {
          invoiceNo: 'INV-2026-0017',
          customer: 'Al Noor Trading',
          amount: 152500.75,
          invoiceDate: '2026-03-01',
          collectionStatus: 'Success',
        },
        {
          invoiceNo: 'INV-2026-0021',
          customer: 'Raya Retail',
          amount: 78200,
          invoiceDate: '2026-02-17',
          collectionStatus: 'Overdue',
        },
        {
          invoiceNo: 'INV-2026-0032',
          customer: 'Giza Distribution',
          amount: 30540.25,
          invoiceDate: '2026-03-10',
          collectionStatus: 'Pending',
        },
      ],
    };
  }

  return {
    reportTitle: 'Dynamic Report (Mock)',
    metadata: {
      columns: [
        { key: 'title', label: 'Title', ui_format: 'text' },
        { key: 'value', label: 'Value', ui_format: 'currency' },
        { key: 'date', label: 'Date', ui_format: 'date' },
        { key: 'status', label: 'Status', ui_format: 'badge' },
      ],
      filters: [{ param: 'q', label: 'Search', type: 'text' }],
    },
    data: [
      { title: 'Item A', value: 1250, date: '2026-03-18', status: 'Success' },
      { title: 'Item B', value: 890, date: '2026-03-20', status: 'Overdue' },
      { title: 'Item C', value: 410, date: '2026-03-22', status: 'Pending' },
    ],
  };
}

@Injectable()
export class MockDynamicDataService implements DynamicDataService {
  getDynamicResponse(prompt: string, _filters: DynamicFilters) {
    const kind = detectPromptKind(prompt ?? '');
    const response = buildResponse(kind);
    return of(response);
  }
}

