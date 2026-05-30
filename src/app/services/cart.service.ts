import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  itens: any[] = [];

  adicionar(item: any) {
    this.itens.push(item);
  }

  obterItens() {
    return this.itens;
  }

  limpar() {
    this.itens = [];
  }

}