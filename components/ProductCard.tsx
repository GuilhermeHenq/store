import * as S from "./ProductCard.styles";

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
    <S.Card $ativo={quantidade > 0}>
      <S.Imagem src={produto.photo} alt={produto.name} />
      <S.Titulo>{produto.name}</S.Titulo>
      <S.Preco>R$ {produto.price.toFixed(2)}</S.Preco>
      <S.Controles>
        <S.Botao onClick={onRemover} disabled={quantidade === 0}>
          -
        </S.Botao>
        <S.NumeroItem>{quantidade}</S.NumeroItem>
        <S.Botao onClick={onAdicionar}>+</S.Botao>
      </S.Controles>
    </S.Card>
  );
}
