"use client";
import { useState } from "react";
import produtosData from "../app/produtos.json";
import ProdutoCard, { Produto } from "../components/ProductCard";
import CarrinhoResumo from "../components/ShoppingCart";
import styled from "styled-components";
import { ShoppingCart } from "lucide-react";

export default function Home() {
  const produtos: Produto[] = produtosData.map((p, index) => ({
    ...p,
    id: index,
  }));

  const [carrinho, setCarrinho] = useState<{ [key: number]: number }>({});
  const [busca, setBusca] = useState("");
  const [mostrarCarrinho, setMostrarCarrinho] = useState(false);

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

  const produtosFiltrados = produtos.filter((p) =>
    p.name.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <Container>
      <NavBar>
        <Logo>AwTech</Logo>
        <Menu>
          <span>Home</span>
          <span>Produtos</span>
          <span>Contato</span>
        </Menu>
      </NavBar>

      <Busca>
        <input
          type="text"
          placeholder="Buscar produtos..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </Busca>

      <Produtos>
        {produtosFiltrados.map((p) => (
          <ProdutoCard
            key={p.id}
            produto={p}
            quantidade={carrinho[p.id] || 0}
            onAdicionar={() => adicionar(p.id)}
            onRemover={() => remover(p.id)}
          />
        ))}
      </Produtos>

      <CarrinhoBotao onClick={() => setMostrarCarrinho((prev) => !prev)}>
        <ShoppingCart size={24} />
        {itensCarrinho.length > 0 && (
          <Badge>{itensCarrinho.reduce((acc, i) => acc + i.quantidade, 0)}</Badge>
        )}
      </CarrinhoBotao>

      {mostrarCarrinho && (
        <CarrinhoPopup>
          <CarrinhoResumo itens={itensCarrinho} />
        </CarrinhoPopup>
      )}
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const NavBar = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background: #2d1fc4;
  color: #fff;
  font-weight: bold;
`;

const Logo = styled.div`
  font-size: 1.2rem;
`;

const Menu = styled.div`
  display: flex;
  gap: 24px;
  span {
    cursor: pointer;
  }
`;

const Busca = styled.div`
  display: flex;
  justify-content: center;
  padding: 16px;
  input {
    width: 60%;
    padding: 8px 12px;
    border-radius: 8px;
    border: 1px solid #ddd;
    font-size: 1rem;
  }
`;

const Produtos = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
  padding: 24px;
`;

const CarrinhoBotao = styled.button`
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: #2d1fc4;
  border: none;
  border-radius: 50%;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  font-size: 1.2rem;
  color: white;
`;

const Badge = styled.span`
  position: absolute;
  top: 12px;
  right: 12px;
  background: red;
  color: white;
  font-size: 0.8rem;
  border-radius: 50%;
  padding: 2px 6px;
`;

const CarrinhoPopup = styled.div`
  position: fixed;
  bottom: 90px;
  right: 24px;
  width: 300px;
  max-height: 400px;
  overflow-y: auto;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  z-index: 10;
  padding: 16px;
`;
