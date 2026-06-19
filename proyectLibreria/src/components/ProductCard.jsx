import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

function ProductCard({ producto }) {
  const { agregarAlCarrito } = useCart();
  const { alternarLista, estaEnLista } = useWishlist();

  const favorito = estaEnLista(producto.id);

  return (
    <div className="group relative flex h-full min-h-[345px] flex-col rounded-xl bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-xl lg:min-h-[395px] lg:p-4">
      {producto.etiqueta && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#0f3b63] px-2.5 py-1.5 text-[11px] font-bold text-white transition group-hover:opacity-0 lg:px-3 lg:py-2 lg:text-xs">
          {producto.etiqueta}
        </span>
      )}

      {producto.descuento && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-red-500 px-2.5 py-1.5 text-[11px] font-bold text-white transition group-hover:opacity-0 lg:px-3 lg:py-2 lg:text-sm">
          {producto.descuento}
        </span>
      )}

      <button
        type="button"
        onClick={() => alternarLista(producto)}
        className={`absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border bg-white text-base shadow-sm transition lg:h-9 lg:w-9 lg:text-lg ${
          favorito
            ? 'border-red-200 text-red-500'
            : 'border-gray-200 text-gray-400 hover:text-red-500'
        }`}
        title="Agregar a lista de deseos"
      >
        {favorito ? '♥' : '♡'}
      </button>

      <Link to={`/producto/${producto.id}`}>
        <div className="flex h-44 items-center justify-center overflow-hidden rounded-lg bg-white lg:h-48">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="h-full w-full scale-[1.60] object-contain transition duration-300 group-hover:scale-[1.70] lg:scale-[1.15] lg:group-hover:scale-[1.22]"
          />
        </div>
      </Link>

      <Link to={`/producto/${producto.id}`}>
        <h3 className="mt-3 line-clamp-3 min-h-[60px] text-[12px] font-semibold leading-5 text-gray-900 hover:text-[#12b5b0] lg:mt-4 lg:min-h-[72px] lg:text-sm lg:leading-6">
          {producto.nombre}
        </h3>
      </Link>

      <div className="mt-auto">
        <p className="mb-3 text-center text-base font-bold text-gray-900 lg:text-lg">
          Bs. {Number(producto.precio).toFixed(2)}
        </p>

        <button
          type="button"
          onClick={() => agregarAlCarrito(producto)}
          className="w-full rounded-full bg-[#12b5b0] px-2 py-2.5 text-[11px] font-bold text-white transition hover:bg-[#0e9a96] lg:py-3 lg:text-sm"
        >
          Añadir al carrito
        </button>
      </div>
    </div>
  );
}

export default ProductCard;