import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusFilter'
})
export class StatusFilterPipe implements PipeTransform {
  transform(items: any[], status: number): any[] {
    if (!items) return [];
    return items.filter(item => item.status === status);
  }
}
