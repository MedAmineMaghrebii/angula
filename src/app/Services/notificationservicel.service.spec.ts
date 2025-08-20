import { TestBed } from '@angular/core/testing';

import { NotificationservicelService } from './notificationservicel.service';

describe('NotificationservicelService', () => {
  let service: NotificationservicelService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotificationservicelService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
