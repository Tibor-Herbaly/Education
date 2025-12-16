import { Component } from '@angular/core';
import {DictionaryService} from '../../../services/dictionary.service';

@Component({
  selector: 'app-dictionary',
  standalone: false,
  templateUrl: './dictionary.component.html',
  styleUrl: './dictionary.component.css',
})
export class DictionaryComponent {
  word = '';
  result = '';
  direction: 'de-hu' | 'hu-de' = 'de-hu';
  loading = false;

  constructor(private dictionary: DictionaryService) {}

  search() {
    if (!this.word.trim()) return;

    this.loading = true;

    const from = this.direction === 'de-hu' ? 'de' : 'hu';
    const to   = this.direction === 'de-hu' ? 'hu' : 'de';

    this.dictionary.translate(this.word, from, to).subscribe({
      next: res => {
        this.result = res.translatedText ?? 'Nincs fordítás';
      },
      error: err => {
        console.error(err);
        this.result = 'Fordítási hiba';
      }
    });
  }
}
