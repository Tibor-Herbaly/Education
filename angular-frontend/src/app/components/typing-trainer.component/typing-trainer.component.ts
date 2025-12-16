import {Component, OnInit} from '@angular/core';

interface LevelConfig {
  name: string;
  sentences: string[];
}

interface TypoError {
  sentence: string;
  position: number;
  expected: string;
  actual: string;
}

@Component({
  selector: 'app-typing-trainer.component',
  standalone: false,
  templateUrl: './typing-trainer.component.html',
  styleUrl: './typing-trainer.component.css'
})
export class TypingTrainerComponent implements OnInit {

  levels: LevelConfig[] = [
    {
      name: 'A1',
      sentences: [
        'Das buch, die lampe, der man.',
        'Es ist mir egal. Ich muss los !'
      ]
    },
    {
      name: 'A2',
      sentences: [
        'Ich lerne jeden Tag Deutsch.',
        'Heute fahre ich mit dem Bus zur Arbeit.'
      ]
    },
    {
      name: 'B1',
      sentences: [
        'Obwohl es geregnet hat, sind wir spazieren gegangen.',
        'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.'
      ]
    },
    {
      name: 'B2',
      sentences: [
        'Wenn ich mehr Zeit hätte, würde ich häufiger deutsche Bücher lesen.',
        'Nachdem sie die Prüfung bestanden hatte, fühlte sie sich erleichtert.'
      ]
    }
  ];

  selectedLevel = this.levels[1];
  sentences: string[] = [];
  currentIndex = 0;

  sentence = '';
  userInput = '';

  correctChars = 0;
  wrongChars = 0;

  totalCorrect = 0;
  totalWrong = 0;

  startTime = 0;
  elapsedSeconds = 0;
  totalTime = 0;
  timer: any;
  errors: TypoError[] = [];

  finished = false;

  ngOnInit() {
    this.startLevel();
  }

  startLevel() {
    this.sentences = this.selectedLevel.sentences;
    this.currentIndex = 0;
    this.totalCorrect = 0;
    this.totalWrong = 0;
    this.totalTime = 0;
    this.finished = false;
    this.loadSentence();
    // this.speakSentence(); // Beszéd kikapcsolva
  }

  loadSentence() {
    this.sentence = this.sentences[this.currentIndex];
    this.userInput = '';
    this.correctChars = 0;
    this.wrongChars = 0;
    this.startTimer();
  }

  startTimer() {
    clearInterval(this.timer);
    this.startTime = Date.now();
    this.timer = setInterval(() => {
      this.elapsedSeconds = Math.floor((Date.now() - this.startTime) / 1000);
    }, 1000);
  }

  onInput(event: Event) {
    this.userInput = (event.target as HTMLInputElement).value;
    this.calculateStats();

    if (this.userInput.length === this.sentence.length) {
      this.nextSentence();
    }
  }

  calculateStats() {
    this.correctChars = 0;
    this.wrongChars = 0;

    for (let i = 0; i < this.userInput.length; i++) {
      if (this.userInput[i] === this.sentence[i]) {
        this.correctChars++;
      } else {
        this.wrongChars++;

        const alreadyLogged = this.errors.some(
          e =>
            e.sentence === this.sentence &&
            e.position === i &&
            e.actual === this.userInput[i]
        );

        if (!alreadyLogged) {
          this.errors.push({
            sentence: this.sentence,
            position: i,
            expected: this.sentence[i],
            actual: this.userInput[i]
          });
        }
      }
    }
  }

  nextSentence() {
    clearInterval(this.timer);
    this.totalTime += this.elapsedSeconds;
    this.totalCorrect += this.correctChars;
    this.totalWrong += this.wrongChars;

    if (this.currentIndex < this.sentences.length - 1) {
      this.currentIndex++;
      this.loadSentence();
      // this.speakSentence(); // Beszéd kikapcsolva
    } else {
      this.finished = true;
    }
  }

  // speakSentence() {
  //   const utterance = new SpeechSynthesisUtterance(this.sentence);
  //   utterance.lang = 'de-DE';
  //   speechSynthesis.speak(utterance);
  // }

  get accuracy(): number {
    const total = this.correctChars + this.wrongChars;
    return total === 0 ? 100 : Math.round((this.correctChars / total) * 100);
  }

  get totalAccuracy(): number {
    const total = this.totalCorrect + this.totalWrong;
    return total === 0 ? 100 : Math.round((this.totalCorrect / total) * 100);
  }

  get wpm(): number {
    if (this.totalTime === 0) return 0;
    const words = this.totalCorrect / 5;
    return Math.round(words / (this.totalTime / 60));
  }

  get cpm(): number {
    if (this.totalTime === 0) return 0;
    return Math.round(this.totalCorrect / (this.totalTime / 60));
  }

  getCharClass(index: number): string {
    if (index >= this.userInput.length) return 'pending';
    return this.userInput[index] === this.sentence[index]
      ? 'correct'
      : 'wrong';
  }
}
