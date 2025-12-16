import { Component } from '@angular/core';
import {VerbCreateModel} from '../../../models/verb-create.model';
import {VerbService} from '../../../services/verb.service';

@Component({
  selector: 'app-verb-admin.component',
  standalone: false,
  templateUrl: './verb-admin.component.html',
  styleUrls: ['./verb-admin.component.css',]
})
export class VerbAdminComponent {

  verb: VerbCreateModel = {
    hu: '',
    infinitiv: '',
    prasens: '',
    prateritum: '',
    perfekt: ''
  };

  constructor(private verbService: VerbService) {}

  save(): void {
    this.verbService.create(this.verb).subscribe({
      next: () => {
        alert('Ige mentve');
        this.verb = {
          hu: '',
          infinitiv: '',
          prasens: '',
          prateritum: '',
          perfekt: ''
        };
      }
    });
  }
}

