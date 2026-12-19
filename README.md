# Árbol de Navidad

He hecho una postal navideña con React y Vite. Tiene un árbol de Navidad dibujado con casillas, como si fuera pixel art, y unas luces que cambian de color.

## Cómo lo he organizado

He separado el dibujo en tres componentes:

- **Arbol**: son 6 filas y cada fila tiene una casilla más que la anterior. Como centro las filas, el árbol sale en forma de triángulo.
- **Tronco**: son 4 filas de 2 casillas marrones.
- **Maceta**: son 2 filas de 4 casillas negras.

En `App.jsx` junto los tres componentes y pongo el título y el botón.

## Cómo funcionan las luces

- He puesto los colores de las luces en un array.
- Uso un contador (`paso`) que sube de 1 en 1 cada medio segundo.
- Cada luz coge su color con el resto (`%`): `colores[(numeroLuz + paso) % colores.length]`. Así cada luz va pasando al siguiente color y parece que las luces se mueven por el árbol.

## El botón "Magia"

En `App.jsx` guardo con `useState` si las luces están encendidas o no. Al pulsar el botón cambio ese estado:

- Si están encendidas, brillan y cambian de color.
- Si están apagadas, se quedan casi transparentes y dejan de cambiar.

## Cómo arrancarlo

```bash
npm install
npm run dev
```
