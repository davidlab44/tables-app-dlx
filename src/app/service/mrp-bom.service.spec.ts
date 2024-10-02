import { TestBed } from '@angular/core/testing';

import { MrpBomService } from './mrp-bom.service';

describe('MrpBomService', () => {
  let service: MrpBomService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MrpBomService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
