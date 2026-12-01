# Ponto de Corte

Landing page fictícia de uma barbearia em Atibaia/SP. Projeto de portfólio em HTML, CSS e JavaScript, sem dependências, sem backend e sem coleta de dados.

- Serviços, preços e duração; galeria filtrável; equipe e horários ilustrativos.
- Agendamento demonstrativo com serviço e barbeiro selecionáveis. A URL do WhatsApp é apenas texto para inspeção: nada é enviado nem aberto.
- Barra móvel com espaço calculado pela sua altura real, incluindo a área segura.
- Fotografias ilustrativas geradas para o projeto. Não representam um comércio ou profissionais reais.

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
