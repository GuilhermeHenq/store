import * as S from "./ShoppingCart.styles";
import { Produto } from "./ProductCard";

interface Props {
  itens: (Produto & { quantidade: number })[];
}

export default function CarrinhoResumo({ itens }: Props) {
  const total = itens.reduce(
    (acc, item) => acc + item.price * item.quantidade,
    0
  );

  return (
    <S.Carrinho $hasItems={itens.length > 0}>
      <S.Title>Carrinho</S.Title>
      {itens.length === 0 ? (
        <S.Span>Seu carrinho está vazio</S.Span>
      ) : (
        <>
          <S.Lista>
            {itens.map((item) => (
              <li key={item.id}>
                {item.name} x {item.quantidade} = R${" "}
                {(item.price * item.quantidade).toFixed(2)}
              </li>
            ))}
          </S.Lista>
          <S.Total>Total: R$ {total.toFixed(2)}</S.Total>
        </>
      )}
    </S.Carrinho>
  );
}

