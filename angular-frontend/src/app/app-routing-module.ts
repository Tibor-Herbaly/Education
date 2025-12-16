import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {TypingTrainerComponent} from './components/german/typing-trainer.component/typing-trainer.component';
import {VerbComponent} from './components/german/verb.component/verb.component';
import {VerbAdminComponent} from './components/german/verb-admin.component/verb-admin.component';
import {VerbQuizComponent} from './components/german/verb-quiz.component/verb-quiz.component';
import {VerbParcticeComponent} from './components/german/verb-parctice.component/verb-parctice.component';
import {DictionaryComponent} from './components/german/dictionary.component/dictionary.component';
import {DerDieDasComponent} from './components/german/der-die-das.component/der-die-das.component';
import {
  EnglichTypingTrainerComponent
} from './components/english/englich-typing-trainer.component/englich-typing-trainer.component';

const routes: Routes = [
  {path: 'typing', component: TypingTrainerComponent},
  {path: 'verb', component: VerbComponent},
  {path: 'verb-admin', component: VerbAdminComponent},
  {path: 'verb-quiz', component: VerbQuizComponent},
  {path: 'verb-practice', component: VerbParcticeComponent},
  {path: 'dictionary', component: DictionaryComponent},
  {path: 'der', component: DerDieDasComponent},
  // Eglish:
  {path: 'english-typing', component: EnglichTypingTrainerComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
