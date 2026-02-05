import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { catchError, map, switchMap, withLatestFrom } from 'rxjs/operators';

import * as ProductActions from './product.actions';
import { selectProductQuery } from './product.selectors';
import { CatalogueService } from '../../../api/catalogue.service';

@Injectable()
export class ProductEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);
  private catalogueService = inject(CatalogueService);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      withLatestFrom(this.store.select(selectProductQuery)),
      switchMap(([action, query]) =>
        this.catalogueService.getProducts(query).pipe(
          map((response) => ProductActions.loadProductsSuccess({ response })),
          catchError((error) => of(ProductActions.loadProductsFailure({ error })))
        )
      )
    )
  );
}