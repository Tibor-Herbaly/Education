import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { Navbar } from './components/navbar/navbar';
import { TypingTrainerComponent } from './components/german/typing-trainer.component/typing-trainer.component';
import { VerbComponent } from './components/german/verb.component/verb.component';
import { VerbAdminComponent } from './components/german/verb-admin.component/verb-admin.component';
import { VerbQuizComponent } from './components/german/verb-quiz.component/verb-quiz.component';
import { VerbParcticeComponent } from './components/german/verb-parctice.component/verb-parctice.component';
import { DictionaryComponent } from './components/german/dictionary.component/dictionary.component';
import { DerDieDasComponent } from './components/german/der-die-das.component/der-die-das.component';
import { EnglichTypingTrainerComponent } from './components/english/englich-typing-trainer.component/englich-typing-trainer.component';

@NgModule({
  declarations: [
    App,
    Navbar,
    TypingTrainerComponent,
    VerbComponent,
    VerbAdminComponent,
    VerbQuizComponent,
    VerbParcticeComponent,
    DictionaryComponent,
    DerDieDasComponent,
    EnglichTypingTrainerComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptorsFromDi())
  ],
  bootstrap: [App]
})
export class AppModule { }
