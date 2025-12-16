import { Component } from '@angular/core';
import {WordService} from '../../../services/word.service';
import {WordModel} from '../../../models/word.model';


@Component({
  selector: 'app-der-die-das',
  standalone: false,
  templateUrl: './der-die-das.component.html',
  styleUrls: ['./der-die-das.component.css']
})
export class DerDieDasComponent {


  roundWords: WordModel[] = [];


  index = 0;
  input = '';
  score = 0;
  finished = false;


  mistakes: { word: string; correct: 'der' | 'die' | 'das'; given: string }[] = [];


  totalRounds = 0;
  totalPoints = 0;


  constructor(private wordService: WordService) {
    this.loadStats();
    this.startRound();
  }


// 🔹 új kör BACKEND-ből
  startRound(): void {
    this.wordService.getRandom(10).subscribe(words => {
      this.roundWords = words;
      this.resetRound();
    });
  }


// 🔹 új kör HIBÁS SZAVAKBÓL (frontend)
  practiceMistakes(): void {
    this.roundWords = this.mistakes.map(m => ({
      word: m.word,
      article: m.correct
    }));
    this.resetRound();
  }


  private resetRound(): void {
    this.index = 0;
    this.score = 0;
    this.input = '';
    this.mistakes = [];
    this.finished = false;
  }


  submit(): void {
    const current = this.roundWords[this.index];


    if (this.input.trim().toLowerCase() === current.article) {
      this.score++;
    } else {
      this.mistakes.push({
        word: current.word,
        correct: current.article,
        given: this.input || '-'
      });
    }


    this.input = '';
    this.index++;


    if (this.index >= this.roundWords.length) {
      this.finishRound();
    }
  }


  finishRound(): void {
    this.finished = true;
    this.totalRounds++;
    this.totalPoints += this.score;
    this.saveStats();
  }


  saveStats(): void {
    localStorage.setItem('derDieDasStats', JSON.stringify({
      totalRounds: this.totalRounds,
      totalPoints: this.totalPoints
    }));
  }


  loadStats(): void {
    const data = localStorage.getItem('derDieDasStats');
    if (data) {
      const parsed = JSON.parse(data);
      this.totalRounds = parsed.totalRounds ?? 0;
      this.totalPoints = parsed.totalPoints ?? 0;
    }
  }
}
