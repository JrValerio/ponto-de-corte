# Ponto de Corte

Landing page fictícia de uma barbearia em Atibaia/SP. Projeto de portfólio em HTML, CSS e JavaScript, sem dependências, sem backend e sem coleta de dados.

- Serviços, preços e duração; galeria filtrável; equipe e horários ilustrativos.
- Agendamento demonstrativo com serviço e barbeiro selecionáveis. A URL do WhatsApp é apenas texto para inspeção: nada é enviado nem aberto.
- Barra móvel com espaço calculado pela sua altura real, incluindo a área segura.
- Material ilustrativo. As fotos da referência vêm do Unsplash; o último cartão usa a imagem gerada do protótipo porque a referência original retornava 404. Os retratos não representam profissionais vinculados à barbearia fictícia.

## Rodar localmente

```sh
python3 -m http.server 8000
```

Acesse `http://localhost:8000`. O site também pode ser publicado no GitHub Pages a partir de `main` e da raiz do repositório. As referências a arquivos são relativas para funcionar em um subdiretório.

## Validação rápida

- Filtrar a galeria por cada categoria e voltar a Todos.
- Abrir o agendamento pelo cartão Combo e conferir preço, duração e mensagem.
- Abrir o agendamento de Rafa e trocar o serviço no seletor.
- Fechar por botão, Esc e clique fora, verificando o retorno do foco.
- Em tela estreita, verificar que o final do rodapé fica acima da barra fixa.

## Referência visual e imagens

Recomposição do layout de referência do GoSkip sem seu shell, rastreadores ou links de agendamento externos. Licença das imagens de banco: [Unsplash](https://unsplash.com/license).

- [hero](https://images.unsplash.com/photo-1503951914875-452162b0f3f1)
- [gal-01](https://images.unsplash.com/photo-1621605815971-fbc98d665033)
- [gal-02](https://images.unsplash.com/photo-1585747860715-2ba37e788b70)
- [gal-03](https://images.unsplash.com/photo-1622287162716-f311baa1a2b8)
- [gal-04](https://images.unsplash.com/photo-1599351431202-1e0f0137899a)
- [gal-05](https://images.unsplash.com/photo-1532710093739-9470acff878f)
- [gal-06](https://images.unsplash.com/photo-1567894340315-735d7c361db0)
- [gal-07](https://images.unsplash.com/photo-1605497788044-5a32c7078486)
- [gal-08](https://images.unsplash.com/photo-1560869713-7d0a29430803)
- [rafa](https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d)
- [bruno](https://images.unsplash.com/photo-1472099645785-5658abf4ff4e)
- [diego](https://images.unsplash.com/photo-1500648767791-00dcc994a43e)
- [interior](https://images.unsplash.com/photo-1585747860715-2ba37e788b70)

Fontes Inter e Oswald incluídas localmente, com as respectivas licenças SIL OFL na pasta de imagens.
