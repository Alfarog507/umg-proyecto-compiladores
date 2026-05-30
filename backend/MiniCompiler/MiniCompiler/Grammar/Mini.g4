grammar Mini;

// =======================
// Regla inicial
// =======================

programa
    : instruccion* EOF
    ;

// =======================
// Instrucciones
// =======================

instruccion
    : declaracion
    | asignacion
    | condicional
    ;

declaracion
    : tipo ID ASSIGN expresion SEMICOLON
    ;

asignacion
    : ID ASSIGN expresion SEMICOLON
    ;

condicional
    : SI LPAREN condicion RPAREN LBRACE instruccion* RBRACE
    ;

// =======================
// Tipos de datos
// =======================

tipo
    : ENTERO
    | DECIMAL
    | TEXTO
    | BOOLEANO
    ;

// =======================
// Condiciones
// =======================

condicion
    : expresion operadorRelacional expresion
    ;

operadorRelacional
    : IGUALDAD
    | DIFERENTE
    | MAYOR
    | MENOR
    | MAYOR_IGUAL
    | MENOR_IGUAL
    ;

// =======================
// Expresiones aritméticas
// =======================

expresion
    : expresion PLUS termino
    | expresion MINUS termino
    | termino
    ;

termino
    : termino MULT factor
    | termino DIV factor
    | factor
    ;

factor
    : NUMBER
    | STRING
    | TRUE
    | FALSE
    | ID
    | LPAREN expresion RPAREN
    ;

// =======================
// Palabras reservadas
// =======================

ENTERO: 'entero';
DECIMAL: 'decimal';
TEXTO: 'texto';
BOOLEANO: 'booleano';
SI: 'si';
TRUE: 'verdadero';
FALSE: 'falso';

// =======================
// Operadores
// =======================

ASSIGN: '=';
IGUALDAD: '==';
DIFERENTE: '!=';
MAYOR_IGUAL: '>=';
MENOR_IGUAL: '<=';
MAYOR: '>';
MENOR: '<';

PLUS: '+';
MINUS: '-';
MULT: '*';
DIV: '/';

// =======================
// Delimitadores
// =======================

SEMICOLON: ';';
LPAREN: '(';
RPAREN: ')';
LBRACE: '{';
RBRACE: '}';

// =======================
// Literales e identificadores
// =======================

NUMBER
    : [0-9]+ ('.' [0-9]+)?
    ;

STRING
    : '"' (~["\r\n])* '"'
    ;

ID
    : [a-zA-Z_][a-zA-Z0-9_]*
    ;

// =======================
// Espacios y comentarios
// =======================

COMMENT
    : '//' ~[\r\n]* -> skip
    ;

WS
    : [ \t\r\n]+ -> skip
    ;