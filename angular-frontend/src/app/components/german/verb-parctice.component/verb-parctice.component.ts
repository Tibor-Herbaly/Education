import { Component } from '@angular/core';
import {VerbModel} from '../../../models/verb.model';
import {VerbService} from '../../../services/verb.service';

type VerbFormKey = 'infinitiv' | 'prasens' | 'prateritum' | 'perfekt';

export interface VerbStat {
  infinitiv: string;
  total: number;
  correct: number;
}

@Component({
  selector: 'app-verb-parctice.component',
  standalone: false,
  templateUrl: './verb-parctice.component.html',
  styleUrl: './verb-parctice.component.css',
})
export class VerbParcticeComponent {

  verb?: VerbModel;

  // melyik alakot írja épp a felhasználó
  currentFormIndex = 0;

  // német igealakok sorrendben
  forms: { key: VerbFormKey; label: string }[] = [
    { key: 'infinitiv', label: 'Infinitiv' },
    { key: 'prasens', label: 'Präsens' },
    { key: 'prateritum', label: 'Präteritum' },
    { key: 'perfekt', label: 'Perfekt' }
  ];

  userInput = '';

  attempts: {
    text: string;
    correct: boolean;
    expected: string;
    form: string;
  }[] = [];

  verbStats: Record<string, VerbStat> = {};

  constructor(private verbService: VerbService) {
    this.loadVerb();
  }

  // 🔀 új random ige
  loadVerb() {
    this.verbService.getRandomOne().subscribe(v => {
      this.verb = v;
      this.currentFormIndex = 0;
      this.attempts = [];
      this.userInput = '';
    });
  }

  // ⏎ ENTER lenyomás
  onEnter() {
    if (!this.verb) return;

    const form = this.forms[this.currentFormIndex];
    const expected = this.normalize(this.verb[form.key]);
    const given = this.normalize(this.userInput);

    const correct = given === expected;

    this.attempts.unshift({
      text: this.userInput,
      correct,
      expected: this.verb[form.key],
      form: form.label
    });

    // ➡️ következő igealak
    this.currentFormIndex++;

    // 🔁 ha végére értünk, elölről kezdjük
    if (this.currentFormIndex >= this.forms.length) {
      this.currentFormIndex = 0;
    }

    this.userInput = '';

    const infinitiv = this.verb.infinitiv;

    if (!this.verbStats[infinitiv]) {
      this.verbStats[infinitiv] = {
        infinitiv,
        total: 0,
        correct: 0
      };
    }

    this.verbStats[infinitiv].total++;

    if (correct) {
      this.verbStats[infinitiv].correct++;
    }
  }

  // egységes összehasonlítás
  normalize(text: string): string {
    return text.trim().toLowerCase();
  }

  // épp melyik alakot kell írni (HTML-hez)
  get currentLabel(): string {
    return this.forms[this.currentFormIndex].label;
  }


}
