import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../Models/producto';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5066/api/productos';
 // Método para obtener la lista de productos desde el backend
  obtenerProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrl);
  }
  // Método para agregar un nuevo producto al backend
  agregarProducto(producto: Omit<Producto, 'id'>): Observable<Producto> {
    //Omit-> Indica que el producto enviado no debe incluir el campo 
    //'id', ya que este será generado por el backend
    return this.http.post<Producto>(this.apiUrl, producto);
    //Hacer una solicitud POST al API
  }
  //metodo para actualizar un producto existente en el backend
  actualizarProducto(id: number, producto: Omit<Producto, 'id'>){
    return this.http.put(`${this.apiUrl}/${id}`, producto);
  }
  // Método para eliminar un producto del backend
  eliminarProducto(id: number){
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
