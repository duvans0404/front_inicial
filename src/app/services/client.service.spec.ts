import { TestBed } from '@angular/core/testing';

import { ClientService } from './client.service';

describe('ClientService', () => {
  let clientService: ClientService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    clientService = TestBed.inject(ClientService);
  });

  it('should be created', () => {
    expect(clientService).toBeTruthy();
  });
});
