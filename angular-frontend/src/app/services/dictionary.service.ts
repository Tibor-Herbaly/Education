import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DictionaryService {
  private api = 'http://localhost:8080/api/dictionary/translate';

  constructor(private http: HttpClient) {}

  translate(text: string, from: string, to: string) {
    return this.http.post<{translatedText: string}>(
      'http://localhost:8080/api/dictionary/translate',
      { text, from, to }
    );
  }

}
