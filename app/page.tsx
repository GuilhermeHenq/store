"use client";
import { useState } from "react";
import produtosData from "../app/produtos.json";
import ProdutoCard, { Produto } from "../components/ProductCard";
import CarrinhoResumo from "../components/ShoppingCart";
import styled from "styled-components";

export default function Home() {
  const produtos: Produto[] = produtosData.map((p, index) => ({
    ...p,
    id: index,
  }));

  const [carrinho, setCarrinho] = useState<{ [key: number]: number }>({});

  const adicionar = (id: number) => {
    setCarrinho((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const remover = (id: number) => {
    setCarrinho((prev) => {
      const qtd = (prev[id] || 0) - 1;
      if (qtd <= 0) {
        const copia = { ...prev };
        delete copia[id];
        return copia;
      }
      return { ...prev, [id]: qtd };
    });
  };

  const itensCarrinho = produtos
    .filter((p) => carrinho[p.id])
    .map((p) => ({ ...p, quantidade: carrinho[p.id] }));

  return (
    <Container>
      <Produtos>
        {produtos.map((p) => (
          <ProdutoCard
            key={p.id}
            produto={p}
            quantidade={carrinho[p.id] || 0}
            onAdicionar={() => adicionar(p.id)}
            onRemover={() => remover(p.id)}
          />
        ))}
      </Produtos>
      <CarrinhoResumo itens={itensCarrinho} />
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  gap: 24px;
  margin: 24px;
`;

const Produtos = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
`;
