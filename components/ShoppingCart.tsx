import styled from "styled-components";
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
    <Carrinho>
      <Title>Carrinho</Title>
      {itens.length === 0 ? (
        <Span>Seu carrinho está vazio</Span>
      ) : (
        <>
          <Lista>
            {itens.map((item) => (
              <li key={item.id}>
                {item.name} x {item.quantidade} = R${" "}
                {(item.price * item.quantidade).toFixed(2)}
              </li>
            ))}
          </Lista>
          <Total>Total: R$ {total.toFixed(2)}</Total>
        </>
      )}
    </Carrinho>
  );
}

const Carrinho = styled.div`
  flex: 1;
  padding: 16px;
  border-radius: 12px;
  background: #f9f9f9;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const Lista = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  color: #333333;
`;

const Total = styled.p`
  font-weight: bold;
  margin-top: 16px;
  font-size: 1.2rem;
  color: #343434;
`;

const Title = styled.h1`
  font-weight: bold;
  margin-top: 16px;
  font-size: 1.2rem;
  color: #000;
`;
const Span = styled.span`
  margin-top: 8px;
  color: #000;
`;
