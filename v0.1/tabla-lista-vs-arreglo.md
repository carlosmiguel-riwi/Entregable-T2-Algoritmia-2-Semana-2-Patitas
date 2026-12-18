# Lista enlazada vs. arreglo

| Aspecto | Lista enlazada | Arreglo de JavaScript |
| --- | --- | --- |
| Organización | Cada nodo guarda un valor y una referencia al siguiente. | Los valores se guardan en posiciones numeradas. |
| Acceso por índice | Es secuencial: hay que recorrer desde la cabeza, O(n). | Directo por índice, normalmente O(1). |
| Búsqueda por valor | Recorre los nodos hasta encontrar el valor, O(n). | También requiere recorrer los elementos, O(n). |
| Insertar al inicio | O(1): se enlaza un nodo nuevo con la cabeza actual. | O(n): hay que desplazar los demás elementos. |
| Insertar al final | O(1) en esta implementación porque conserva una referencia a la cola. | Amortizado O(1) con `push`. |
| Eliminar un valor | O(n) para encontrarlo; al encontrarlo, se ajustan referencias. | O(n) para buscarlo y desplazar los elementos posteriores. |
| Memoria | Cada elemento necesita además una referencia al siguiente nodo. | Guarda los elementos en una estructura indexada, sin enlaces por elemento. |
| Uso conveniente | Inserciones y eliminaciones frecuentes al inicio o mediante un nodo ya localizado. | Acceso rápido por índice y recorrido sencillo de elementos. |

Las complejidades describen el costo típico en función de `n`, la cantidad de
elementos. En JavaScript, el motor administra la memoria de ambas estructuras.
