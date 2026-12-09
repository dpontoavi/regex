export const categories = [
  {
    id: "email",
    name: "E-mail",
    regex: String.raw`^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$`,
    description: "Reconhece um formato simplificado de endereço de e-mail.",
    explanation: (
      <>
        <strong>Decomposição:</strong> usuário com um ou mais caracteres
        permitidos, <code>@</code>, domínio, ponto e sufixo com pelo menos duas
        letras. É uma validação didática simplificada.
      </>
    ),
    invalid: "ana@exemplo",
    valid: "ana.silva@exemplo.com",
    invalidHint:
      "Caracteres especiais, conteúdo extra ou outros elementos fora do padrão podem fazer com que o regex rejeite a cadeia.",
    language: (
      <>
        L<sub>e-mail</sub> contém cadeias que correspondem exatamente ao formato
        simplificado indicado; as âncoras <code>^</code> e <code>$</code>{" "}
        impedem texto extra antes ou depois.
      </>
    ),
    graph: {
      nodes: [
        { id: "q0", x: 90, y: 125 },
        { id: "q1", x: 235, y: 125 },
        { id: "q2", x: 385, y: 125 },
        { id: "q3", x: 555, y: 125 },
        { id: "q4", x: 715, y: 125 },
        { id: "q5", x: 865, y: 125 },
        { id: "q6", x: 1015, y: 125, accept: true },
      ],
      edges: [
        {
          from: "q0",
          to: "q1",
          d: "M 110 125 L 215 125",
          x: 162,
          y: 108,
          label: "[\\w.+-]",
        },
        {
          from: "q1",
          to: "q1",
          d: "M 218 106 C 185 48 285 48 252 106",
          x: 235,
          y: 49,
          label: "[\\w.+-]",
        },
        {
          from: "q1",
          to: "q2",
          d: "M 255 125 L 365 125",
          x: 310,
          y: 108,
          label: "@",
        },
        {
          from: "q2",
          to: "q2",
          d: "M 368 106 C 335 48 435 48 402 106",
          x: 385,
          y: 49,
          label: "[\\w.-]",
        },
        {
          from: "q2",
          to: "q3",
          d: "M 405 125 L 535 125",
          x: 470,
          y: 108,
          label: ".",
        },
        {
          from: "q3",
          to: "q4",
          d: "M 575 125 L 695 125",
          x: 635,
          y: 108,
          label: "[A-Za-z]",
        },
        {
          from: "q4",
          to: "q5",
          d: "M 735 125 L 845 125",
          x: 790,
          y: 108,
          label: "[A-Za-z]",
        },
        {
          from: "q5",
          to: "q6",
          d: "M 885 125 L 995 125",
          x: 940,
          y: 108,
          label: "[A-Za-z]",
        },
        {
          from: "q6",
          to: "q6",
          d: "M 998 106 C 965 48 1065 48 1032 106",
          x: 1015,
          y: 49,
          label: "[A-Za-z]",
        },
      ],
    },
  },
  {
    id: "numbers",
    name: "Números",
    regex: String.raw`^-?\d+(\.\d+)?$`,
    description: "Aceita inteiros ou decimais com ponto e sinal negativo opcional.",
    explanation: (
      <>
        <strong>Decomposição:</strong> sinal <code>-</code> opcional, um ou
        mais dígitos e, opcionalmente, ponto seguido por um ou mais dígitos.
      </>
    ),
    invalid: "12,5",
    valid: "-12.5",
    invalidHint:
      "Caracteres especiais, conteúdo extra ou outros elementos fora do padrão podem fazer com que o regex rejeite a cadeia.",
    language: (
      <>
        L<sub>números</sub> = {"{"}cadeias formadas por um inteiro
        opcionalmente negativo, com parte decimal opcional separada por
        ponto{"}"}. A regex valida o formato, não operações aritméticas.
      </>
    ),
    graph: {
      nodes: [
        { id: "q0", x: 100, y: 130 },
        { id: "q1", x: 280, y: 130 },
        { id: "q2", x: 490, y: 130, accept: true },
        { id: "q3", x: 700, y: 130 },
        { id: "q4", x: 920, y: 130, accept: true },
      ],
      edges: [
        {
          from: "q0",
          to: "q1",
          d: "M 120 130 L 260 130",
          x: 190,
          y: 113,
          label: "−",
        },
        {
          from: "q0",
          to: "q2",
          d: "M 107 110 C 145 38 405 38 472 112",
          x: 287,
          y: 56,
          label: "\\d",
        },
        {
          from: "q1",
          to: "q2",
          d: "M 300 130 L 470 130",
          x: 385,
          y: 113,
          label: "\\d",
        },
        {
          from: "q2",
          to: "q2",
          d: "M 473 111 C 440 53 540 53 507 111",
          x: 490,
          y: 54,
          label: "\\d",
        },
        {
          from: "q2",
          to: "q3",
          d: "M 510 130 L 680 130",
          x: 595,
          y: 113,
          label: ".",
        },
        {
          from: "q3",
          to: "q4",
          d: "M 720 130 L 900 130",
          x: 810,
          y: 113,
          label: "\\d",
        },
        {
          from: "q4",
          to: "q4",
          d: "M 903 111 C 870 53 970 53 937 111",
          x: 920,
          y: 54,
          label: "\\d",
        },
      ],
    },
  },
  {
    id: "dates",
    name: "Datas",
    regex: String.raw`^\d{2}/\d{2}/\d{4}$`,
    description: "Reconhece a forma DD/MM/AAAA, sem conferir se a data existe.",
    explanation: (
      <>
        <strong>Decomposição:</strong> dois dígitos, barra, dois dígitos, barra
        e quatro dígitos. <strong>Atenção:</strong> o padrão verifica apenas o
        formato, não a validade no calendário.
      </>
    ),
    invalid: "31-12-2026",
    valid: "31/12/2026",
    invalidHint:
      "Caracteres especiais, conteúdo extra ou outros elementos fora do padrão podem fazer com que o regex rejeite a cadeia.",
    language: (
      <>
        L<sub>datas</sub> representa cadeias no formato DD/MM/AAAA. Por escolha
        didática, <code>45/19/2026</code> também pertence a essa linguagem de
        formato, embora não seja uma data válida.
      </>
    ),
    graph: {
      nodes: [
        { id: "q0", x: 100, y: 130 },
        { id: "q1", x: 300, y: 130 },
        { id: "q2", x: 490, y: 130 },
        { id: "q3", x: 680, y: 130 },
        { id: "q4", x: 870, y: 130 },
        { id: "q5", x: 1060, y: 130, accept: true },
      ],
      edges: [
        {
          from: "q0",
          to: "q1",
          d: "M 120 130 L 280 130",
          x: 200,
          y: 113,
          label: "\\d{2}",
        },
        {
          from: "q1",
          to: "q2",
          d: "M 320 130 L 470 130",
          x: 395,
          y: 113,
          label: "/",
        },
        {
          from: "q2",
          to: "q3",
          d: "M 510 130 L 660 130",
          x: 585,
          y: 113,
          label: "\\d{2}",
        },
        {
          from: "q3",
          to: "q4",
          d: "M 700 130 L 850 130",
          x: 775,
          y: 113,
          label: "/",
        },
        {
          from: "q4",
          to: "q5",
          d: "M 890 130 L 1040 130",
          x: 965,
          y: 113,
          label: "\\d{4}",
        },
      ],
    },
  },
  {
    id: "cep",
    name: "CEP",
    regex: String.raw`^\d{5}-?\d{3}$`,
    description: "Aceita oito dígitos, com hífen opcional após os cinco primeiros.",
    explanation: (
      <>
        <strong>Decomposição:</strong> cinco dígitos, hífen opcional e mais
        três dígitos. A expressão reconhece o formato, sem verificar se o CEP
        existe.
      </>
    ),
    invalid: "1234-567",
    valid: "01310-100",
    invalidHint:
      "Caracteres especiais, conteúdo extra ou outros elementos fora do padrão podem fazer com que o regex rejeite a cadeia.",
    language: (
      <>
        L<sub>CEP</sub> = {"{"}cadeias com oito dígitos, com ou sem hífen entre
        o quinto e o sexto dígito{"}"}. O padrão reconhece o formato; não
        consulta a existência do CEP.
      </>
    ),
    graph: {
      nodes: [
        { id: "q0", x: 100, y: 130 },
        { id: "q1", x: 350, y: 130 },
        { id: "q2", x: 610, y: 65 },
        { id: "q3", x: 610, y: 195 },
        { id: "q4", x: 930, y: 130, accept: true },
      ],
      edges: [
        {
          from: "q0",
          to: "q1",
          d: "M 120 130 L 330 130",
          x: 225,
          y: 113,
          label: "\\d{5}",
        },
        {
          from: "q1",
          to: "q2",
          d: "M 370 123 C 430 74 518 65 590 65",
          x: 483,
          y: 70,
          label: "ε",
        },
        {
          from: "q1",
          to: "q3",
          d: "M 370 137 C 430 186 518 195 590 195",
          x: 483,
          y: 190,
          label: "-",
        },
        {
          from: "q2",
          to: "q4",
          d: "M 630 72 C 710 72 815 105 910 124",
          x: 775,
          y: 81,
          label: "\\d{3}",
        },
        {
          from: "q3",
          to: "q4",
          d: "M 630 188 C 710 188 815 155 910 136",
          x: 775,
          y: 178,
          label: "\\d{3}",
        },
      ],
    },
  },
  {
    id: "identifiers",
    name: "Identificadores",
    regex: String.raw`^[A-Za-z_][A-Za-z0-9_]*$`,
    description: "Regra comum para nomes de variáveis em linguagens de programação.",
    explanation: (
      <>
        <strong>Decomposição:</strong> o primeiro caractere deve ser uma letra
        ou <code>_</code>; os seguintes podem ser letras, dígitos ou{" "}
        <code>_</code>, inclusive nenhum.
      </>
    ),
    invalid: "2nome",
    valid: "total_itens2",
    invalidHint:
      "Caracteres especiais, conteúdo extra ou outros elementos fora do padrão podem fazer com que o regex rejeite a cadeia.",
    language: (
      <>
        L<sub>identificadores</sub> contém cadeias que começam com letra ou
        sublinhado e continuam com zero ou mais letras, dígitos ou sublinhados.
      </>
    ),
    graph: {
      nodes: [
        { id: "q0", x: 180, y: 130 },
        { id: "q1", x: 490, y: 130, accept: true },
      ],
      edges: [
        {
          from: "q0",
          to: "q1",
          d: "M 200 130 L 470 130",
          x: 335,
          y: 113,
          label: "[A-Za-z_]",
        },
        {
          from: "q1",
          to: "q1",
          d: "M 473 111 C 425 35 555 35 507 111",
          x: 490,
          y: 43,
          label: "[A-Za-z0-9_]",
        },
      ],
    },
  },
  {
    id: "phone",
    name: "Telefone",
    regex: String.raw`^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$`,
    description: "Exemplo simplificado de telefone brasileiro com DDD.",
    explanation: (
      <>
        <strong>Decomposição:</strong> parênteses, espaço e hífen opcionais;
        DDD com dois dígitos; número com quatro ou cinco dígitos, seguido de
        quatro finais.
      </>
    ),
    invalid: "(11) 9876-543",
    valid: "(11) 98765-4321",
    invalidHint:
      "Caracteres especiais, conteúdo extra ou outros elementos fora do padrão podem fazer com que o regex rejeite a cadeia.",
    language: (
      <>
        L<sub>telefone</sub> reúne cadeias com DDD de dois dígitos e número de 8
        ou 9 dígitos, conforme o padrão simplificado. Como os parênteses são
        opcionais independentemente, a regex não exige que abram e fechem em
        par.
      </>
    ),
    graph: {
      nodes: [
        { id: "q0", x: 85, y: 130 },
        { id: "q1", x: 225, y: 130 },
        { id: "q2", x: 365, y: 130 },
        { id: "q3", x: 505, y: 130 },
        { id: "q4", x: 645, y: 130 },
        { id: "q5", x: 785, y: 130 },
        { id: "q6", x: 925, y: 130 },
        { id: "q7", x: 1065, y: 130, accept: true },
      ],
      edges: [
        {
          from: "q0",
          to: "q1",
          d: "M 105 130 L 205 130",
          x: 155,
          y: 113,
          label: "\\(?",
        },
        {
          from: "q1",
          to: "q2",
          d: "M 245 130 L 345 130",
          x: 295,
          y: 113,
          label: "\\d{2}",
        },
        {
          from: "q2",
          to: "q3",
          d: "M 385 130 L 485 130",
          x: 435,
          y: 113,
          label: "\\)?",
        },
        {
          from: "q3",
          to: "q4",
          d: "M 525 130 L 625 130",
          x: 575,
          y: 113,
          label: "\\s?",
        },
        {
          from: "q4",
          to: "q5",
          d: "M 665 130 L 765 130",
          x: 715,
          y: 113,
          label: "\\d{4,5}",
        },
        {
          from: "q5",
          to: "q6",
          d: "M 805 130 L 905 130",
          x: 855,
          y: 113,
          label: "-?",
        },
        {
          from: "q6",
          to: "q7",
          d: "M 945 130 L 1045 130",
          x: 995,
          y: 113,
          label: "\\d{4}",
        },
      ],
    },
  },
];
