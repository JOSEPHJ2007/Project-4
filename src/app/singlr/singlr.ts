import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../api';

@Component({
  selector: 'app-singlr',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './singlr.html',
  styleUrl: './singlr.css'
})
export class Singlr implements OnInit {
  product: any;

  constructor(
    private route: ActivatedRoute,
    private api: Api,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getSingleProduct(id).subscribe((data) => {
        this.product = data;
        this.cdr.detectChanges();
      });
    }
  }
}
