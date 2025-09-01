import styled from "styled-components";

export interface Produto {
  id: number;
  name: string;
  price: number;
  photo: string;
  active: boolean;
  quantity: number;
}

interface Props {
  produto: Produto;
  quantidade: number;
  onAdicionar: () => void;
  onRemover: () => void;
}

export default function ProdutoCard({
  produto,
  quantidade,
  onAdicionar,
  onRemover,
}: Props) {
  return (
    <Card>
      <Imagem src={produto.photo} alt={produto.name} />
      <Titulo>{produto.name}</Titulo>
      <Preco>R$ {produto.price.toFixed(2)}</Preco>
      <Controles>
        <Botao onClick={onRemover} disabled={quantidade === 0}>
          -
        </Botao>
        <NumeroItem>{quantidade}</NumeroItem>
        <Botao onClick={onAdicionar}>+</Botao>
      </Controles>
    </Card>
  );
}

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const Imagem = styled.img`
  width: 120px;
  height: auto;
  object-fit: contain;
`;

const Titulo = styled.h4`
  margin: 8px 0 4px;
  color: #000;
`;

const NumeroItem = styled.span`
  color: #000;
`;

const Preco = styled.p`
  font-weight: bold;
  margin-bottom: 12px;
  color: #383838;
`;

const Controles = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const Botao = styled.button`
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: #ffbc0d;
  color: #000;
  font-weight: bold;
  cursor: pointer;

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;
