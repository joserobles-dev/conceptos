export const tarjeta = ({ nombre, precio }) => '<div><h3>' + nombre + '</h3><p>' + precio + '</p></div>';
export const listaTarjetas = (ps) => ps.map(tarjeta).join('');
