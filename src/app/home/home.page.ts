import { Component } from '@angular/core';
import { Router } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonButtons,
  IonIcon
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { cartOutline } from 'ionicons/icons';

import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonButtons,
    IonIcon
  ]
})
export class HomePage {

  constructor(
    private router: Router,
    private cartService: CartService
  ) {
    addIcons({
      cartOutline
    });
  }

  irParaCarrinho() {
    this.router.navigate(['/cart']);
  }

  adicionarPedido(nome: string, preco: number) {
    this.cartService.adicionar({
      nome,
      preco
    });

    alert(nome + ' adicionado ao carrinho!');
  }

}