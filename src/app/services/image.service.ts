import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ImageService {

  private imageUrl =
    'https://localhost:7268/api/images/UploadImage';

  constructor(private http: HttpClient) {}

  uploadImage(file: File): Observable<any> {

    const formData = new FormData();

    formData.append('file', file, file.name);

    return this.http.post<any>(
      this.imageUrl,
      formData
    );
  }
}