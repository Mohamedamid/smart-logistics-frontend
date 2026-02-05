// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { CatalogueService, Product } from '../../../../api/catalogue.service';
// import { CartService } from '../../../../api/cart.service';
// import Swal from 'sweetalert2';

// @Component({
//   selector: 'app-catalogue',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './catalogue.component.html',
//   styleUrls: ['./catalogue.component.scss']
// })
// export class CatalogueComponent implements OnInit {

//   products: Product[] = [];
//   filteredProducts: Product[] = []; 
//   searchTerm: string = '';
//   isLoading: boolean = true;

//   constructor(
//     private catalogueService: CatalogueService,
//     private cartService: CartService
//   ) {}

//   ngOnInit(): void {
//     this.loadProducts();
//   }

//   loadProducts() {
//     this.isLoading = true;
//     this.catalogueService.getProducts().subscribe({
//       next: (data) => {
//         this.products = data;
//         this.filteredProducts = data;
//         this.isLoading = false;
//       },
//       error: (err) => {
//         console.error('Erreur chargement:', err);
//         this.isLoading = false;
//       }
//     });
//   }

//   onSearch() {
//     if (!this.searchTerm || this.searchTerm.trim() === '') {
//       this.filteredProducts = this.products; 
//       return;
//     }

//     this.isLoading = true;
//     this.catalogueService.searchProducts(this.searchTerm).subscribe({
//       next: (data) => {
//         this.filteredProducts = data;
//         this.isLoading = false;
//       },
//       error: (err) => {
//         console.error('Erreur recherche:', err);
//         this.isLoading = false;
//       }
//     });
//   }

//   // ✅ إضافة للسلة بـ SweetAlert Toast
//   addToCart(product: Product) {
//     this.cartService.addToCart(product.id, 1).subscribe({
//       next: () => {
//         // 🟢 Toast Notification (خفيفة وزوينة)
//         const Toast = Swal.mixin({
//           toast: true,
//           position: 'top-end',
//           showConfirmButton: false,
//           timer: 3000,
//           timerProgressBar: true,
//           didOpen: (toast) => {
//             toast.onmouseenter = Swal.stopTimer;
//             toast.onmouseleave = Swal.resumeTimer;
//           }
//         });

//         Toast.fire({
//           icon: 'success',
//           title: `${product.name} ajouté au panier`
//         });
//       },
//       error: (err) => {
//         // 🔴 Error Popup
//         console.error("Détails erreur:", err);
//         let msg = "Erreur inconnue";
        
//         if (typeof err.error === 'string') {
//            msg = err.error;
//         } else if (err.error && err.error.message) {
//            msg = err.error.message;
//         }
        
//         Swal.fire({
//           icon: 'error',
//           title: 'Oups...',
//           text: msg,
//           confirmButtonColor: '#d33'
//         });
//       }
//     });
//   }
// }



import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

// ✅ IMPORTS DIRECTS (Eviter index.ts)
import * as ProductActions from '../../store/product.actions';
import { selectProducts, selectLoading, selectError, selectPagination } from '../../store/product.selectors';
import { Product } from '../../../../core/models/product.model';
import { CartService } from '../../../../api/cart.service';
import Swal from 'sweetalert2';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  // 🛑 RED BALK: Ghir CommonModule w FormsModule hna. LA MODULE LA ROUTE.
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './catalogue.component.html',
  styleUrls: ['./catalogue.component.scss']
})
export class CatalogueComponent implements OnInit {

  products$: Observable<Product[]>;
  loading$: Observable<boolean>;
  error$: Observable<any>;
  pagination$: Observable<any>;

  searchTerm: string = '';

  constructor(
    private store: Store,
    private cartService: CartService
  ) {
    this.products$ = this.store.select(selectProducts);
    this.loading$ = this.store.select(selectLoading);
    this.error$ = this.store.select(selectError);
    this.pagination$ = this.store.select(selectPagination);
  }

  ngOnInit(): void {
    this.store.dispatch(ProductActions.loadProducts());
  }

  onSearch() {
    this.store.dispatch(ProductActions.setQuery({ 
      query: { search: this.searchTerm, page: 0 } 
    }));
    this.store.dispatch(ProductActions.loadProducts());
  }

  onCategoryChange(event: any) {
    const category = event.target.value;
    this.store.dispatch(ProductActions.setQuery({ 
      query: { category: category, page: 0 } 
    }));
    this.store.dispatch(ProductActions.loadProducts());
  }

  onPageChange(pageIndex: number) {
    this.store.dispatch(ProductActions.setQuery({ 
      query: { page: pageIndex } 
    }));
    this.store.dispatch(ProductActions.loadProducts());
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product.id, 1).subscribe({
      next: () => {
        const Toast = Swal.mixin({
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true
        });
        Toast.fire({ icon: 'success', title: `${product.name} ajouté au panier` });
      },
      error: (err) => Swal.fire('Erreur', 'Impossible d\'ajouter au panier', 'error')
    });
  }
}