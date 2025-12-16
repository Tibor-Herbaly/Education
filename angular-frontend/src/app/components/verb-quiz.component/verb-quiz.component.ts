import {Component, OnInit} from '@angular/core';
import {VerbModel} from '../../../models/verb.model';
import {VerbService} from '../../../services/verb.service';

interface UserAnswer {
  hu?: string;
  infinitiv?: string;
  prasens?: string;
  prateritum?: string;
  perfekt?: string;
}

@Component({
  selector: 'app-verb-quiz.component',
  standalone: false,
  templateUrl: './verb-quiz.component.html',
  styleUrls: ['./verb-quiz.component.css',]
})
export class VerbQuizComponent implements OnInit {

  verbs: VerbModel[] = [];
  currentIndex = 0;
  userAnswer: UserAnswer = {};
  results: {verb: VerbModel, user: UserAnswer, score: number}[] = [];
  direction: 'huToDe' | 'deToHu' = 'huToDe';
  totalScore = 0;

  constructor(private verbService: VerbService) {}

  ngOnInit(): void {
    this.loadVerbs();
  }

  loadVerbs() {
    this.verbService.getRandom10().subscribe(v => this.verbs = v);
  }

  submit() {
    const currentVerb = this.verbs[this.currentIndex];
    let score = 0;

    if (this.direction === 'huToDe') {
      if (this.userAnswer.infinitiv?.trim() === currentVerb.infinitiv) score++;
      if (this.userAnswer.prasens?.trim() === currentVerb.prasens) score++;
      if (this.userAnswer.prateritum?.trim() === currentVerb.prateritum) score++;
      if (this.userAnswer.perfekt?.trim() === currentVerb.perfekt) score++;
    } else { // deToHu
      if (this.userAnswer.hu?.trim() === currentVerb.hu) score = 1; // csak alapige
    }

    this.results.push({verb: currentVerb, user: {...this.userAnswer}, score});
    this.totalScore += score;
    this.userAnswer = {};

    if (this.currentIndex < this.verbs.length - 1) {
      this.currentIndex++;
    }
  }

  isFinished() {
    return this.currentIndex >= this.verbs.length - 1;
  }

  resetQuiz() {
    this.currentIndex = 0;
    this.totalScore = 0;
    this.results = [];
    this.userAnswer = {};
    this.loadVerbs(); // újra betölti a 10 random igét
  }

}
