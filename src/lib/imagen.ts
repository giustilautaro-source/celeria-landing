/** Para <Image>: la foto en el tamaño justo, de las que arma scripts/imagenes.mjs. */
export default function imagen({ src, width }: { src: string; width: number }) {
  return `${src.replace("/landing/", "/landing/opt/")}-${width}.webp`;
}
