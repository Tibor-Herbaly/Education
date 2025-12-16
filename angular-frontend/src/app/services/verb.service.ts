import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {VerbModel} from '../models/verb.model';
import {VerbCreateModel} from '../models/verb-create.model';

@Injectable({
  providedIn: 'root',
})
export class VerbService {

  private api = 'http://localhost:8080/api/verbs';


  constructor(private http: HttpClient) {}


  getAll() {
    return this.http.get<VerbModel[]>(this.api);
  }


  create(verb: VerbCreateModel) {
    return this.http.post<void>(this.api, verb);
  }

  getRandom10() {
    return this.http.get<VerbModel[]>('http://localhost:8080/api/verbs/random');
  }

  getRandomOne() {
    return this.http.get<VerbModel>('http://localhost:8080/api/verbs/random-one');
  }

}
