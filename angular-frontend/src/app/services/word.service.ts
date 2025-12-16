import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {WordModel} from '../models/word.model';

@Injectable({
  providedIn: 'root',
})
export class WordService {

  private api = 'http://localhost:8080/api/words';


  constructor(private http: HttpClient) {}


  getRandom(limit = 10) {
    return this.http.get<WordModel[]>(`${this.api}/random?limit=${limit}`);
  }

}
