import {Component, OnInit} from '@angular/core';
import {VerbModel} from '../../../models/verb.model';
import {VerbService} from '../../../services/verb.service';

@Component({
  selector: 'app-verb.component',
  standalone: false,
  templateUrl: './verb.component.html',
  styleUrls: ['./verb.component.css',]
})
export class VerbComponent implements OnInit {

  verbs: VerbModel[] = [];

  constructor(private verbService: VerbService) {}

  ngOnInit(): void {
    this.verbService.getAll().subscribe({
      next: v => this.verbs = v,
      error: err => console.error('Hiba az igék lekérésekor', err)
    });
  }

}
