import { createContext, useContext, useEffect, useState } from 'react';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [listaDeseos, setListaDeseos] = useState(() => {
    const guardado = localStorage.getItem('wishlistMagnoletyc');

    if (!guardado) return [];

    try {
      return JSON.parse(guardado);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('wishlistMagnoletyc', JSON.stringify(listaDeseos));
  }, [listaDeseos]);

  const estaEnLista = (id) => {
    return listaDeseos.some((producto) => producto.id === id);
  };

  const agregarALista = (producto) => {
    setListaDeseos((listaActual) => {
      const existe = listaActual.some((item) => item.id === producto.id);

      if (existe) {
        return listaActual;
      }

      return [...listaActual, producto];
    });
  };

  const quitarDeLista = (id) => {
    setListaDeseos((listaActual) =>
      listaActual.filter((producto) => producto.id !== id)
    );
  };

  const alternarLista = (producto) => {
    if (estaEnLista(producto.id)) {
      quitarDeLista(producto.id);
    } else {
      agregarALista(producto);
    }
  };

  const vaciarLista = () => {
    setListaDeseos([]);
    localStorage.removeItem('wishlistMagnoletyc');
  };

  const totalDeseos = listaDeseos.length;

  return (
    <WishlistContext.Provider
      value={{
        listaDeseos,
        totalDeseos,
        estaEnLista,
        agregarALista,
        quitarDeLista,
        alternarLista,
        vaciarLista,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}