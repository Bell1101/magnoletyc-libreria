import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    const carritoGuardado = localStorage.getItem('carritoMagnoletyc');

    if (!carritoGuardado) return [];

    try {
      return JSON.parse(carritoGuardado).map((item) => ({
        ...item,
        precio: Number(item.precio),
        cantidad: Number(item.cantidad),
      }));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('carritoMagnoletyc', JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (producto, cantidad = 1) => {
    setCarrito((carritoActual) => {
      const carritoNormalizado = carritoActual.map((item) => ({
        ...item,
        precio: Number(item.precio),
        cantidad: Number(item.cantidad),
      }));

      const productoExiste = carritoNormalizado.find(
        (item) => item.id === producto.id
      );

      if (productoExiste) {
        return carritoNormalizado.map((item) => {
          if (item.id === producto.id) {
            return {
              ...item,
              cantidad: Number(item.cantidad) + Number(cantidad),
            };
          }

          return item;
        });
      }

      return [
        ...carritoNormalizado,
        {
          ...producto,
          precio: Number(producto.precio),
          cantidad: Number(cantidad),
        },
      ];
    });
  };

  const aumentarCantidad = (id) => {
    setCarrito((carritoActual) =>
      carritoActual.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            cantidad: Number(item.cantidad) + 1,
          };
        }

        return item;
      })
    );
  };

  const disminuirCantidad = (id) => {
    setCarrito((carritoActual) =>
      carritoActual
        .map((item) => {
          if (item.id === id) {
            return {
              ...item,
              cantidad: Number(item.cantidad) - 1,
            };
          }

          return item;
        })
        .filter((item) => Number(item.cantidad) > 0)
    );
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((carritoActual) =>
      carritoActual.filter((item) => item.id !== id)
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
    localStorage.removeItem('carritoMagnoletyc');
  };

  const totalProductos = useMemo(() => {
    return carrito.reduce((total, item) => {
      return total + Number(item.cantidad);
    }, 0);
  }, [carrito]);

  const totalCompra = useMemo(() => {
    return carrito.reduce((total, item) => {
      return total + Number(item.precio) * Number(item.cantidad);
    }, 0);
  }, [carrito]);

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        aumentarCantidad,
        disminuirCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
        totalProductos,
        totalCompra,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}