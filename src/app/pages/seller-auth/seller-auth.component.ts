import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SellerService } from '../../services/seller.service';
import { Router } from '@angular/router';
import { LogIn, SignUp } from '../../data-type';

@Component({
  selector: 'app-seller-auth',
  imports: [CommonModule, FormsModule],
  templateUrl: './seller-auth.component.html',
  styleUrl: './seller-auth.component.css'
})
export class SellerAuthComponent implements OnInit{
  constructor(private seller:SellerService, private router: Router){}

  showLogin = false;
  authError:string = '';

  ngOnInit(): void {
    this.seller.reloadSeller();
  }

  signUp(data:SignUp): void{
    console.warn(data);
    this.seller.userSignUp(data);
  }
  logIn(data:LogIn): void{
    // console.warn(data);
    this.seller.userLogIn(data);
    this.seller.isLoginError.subscribe((isError) => {
      if(isError){
        this.authError = "Email or password is not correct";
        alert(this.authError);
      }
    })
  }

  openLogin(){
    this.showLogin = true;
  }
  openSignup(){
    this.showLogin = false;
  }
}
