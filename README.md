# Cadastro de pessoas com Spring Boot

**Java · Spring Boot · Maven**

Projeto da trilha da Digital Innovation One. O fluxo de cadastro passa pelos objetos de entrada, pelo mapeamento de pessoas e telefones e pela camada de persistência.

## Por onde começar

- [src/main/java/one/digitalinnovation/personapi/controller/PersonController.java](./src/main/java/one/digitalinnovation/personapi/controller/PersonController.java)
- [src/main/java/one/digitalinnovation/personapi/service/PersonService.java](./src/main/java/one/digitalinnovation/personapi/service/PersonService.java)
- [src/test/java/one/digitalinnovation/personapi/service/PersonServiceTest.java](./src/test/java/one/digitalinnovation/personapi/service/PersonServiceTest.java)

## Execução local

```bash
sh mvnw test
```

## Como conferir

Há dois pacotes de aplicação no repositório. Para acompanhar o serviço com DTOs e testes de negócio, use a árvore `one.digitalinnovation.personapi`. Leia os testes junto dos métodos do serviço para comparar entrada e resposta.

---

## Documentação original

<h2>Digital Innovation: Expert class - Desenvolvendo um sistema de gerenciamento de pessoas em API REST com Spring Boot</h2>

Nesta live coding vamos desenvolver um pequeno sistema para o gerenciamento de pessoas de uma empresa através de uma API REST, criada com o Spring Boot.

Durante a sessão, serão desenvolvidos e abordados os seguintes tópicos:

* Setup inicial de projeto com o Spring Boot Initialzr 
* Criação de modelo de dados para o mapeamento de entidades em bancos de dados
* Desenvolvimento de operações de gerenciamento de usuários (Cadastro, leitura, atualização e remoção de pessoas de um sistema).
* Relação de cada uma das operações acima com o padrão arquitetural REST, e a explicação de cada um dos conceitos REST envolvidos durante o desenvolvimento do projeto.
* Desenvolvimento de testes unitários para validação das funcionalidades
* Implantação do sistema na nuvem através do Heroku

Para executar o projeto no terminal, digite o seguinte comando:

```shell script
mvn spring-boot:run 
```

Após executar o comando acima, basta apenas abrir o seguinte endereço e visualizar a execução do projeto:

```
http://localhost:8080/api/v1/people
```


São necessários os seguintes pré-requisitos para a execução do projeto desenvolvido durante a aula:

* Java 11 ou versões superiores.
* Maven 3.6.3 ou versões superiores.
* Intellj IDEA Community Edition ou sua IDE favorita.
* Controle de versão GIT instalado na sua máquina.
* Conta no GitHub para o armazenamento do seu projeto na nuvem.
* Conta no Heroku para o deploy do projeto na nuvem
* Muita vontade de aprender e compartilhar conhecimento :)


codigo do projeto dio java spring

## Revisão de pessoas

Valide um lote fictício antes de montar as requisições para a API. Consulte os problemas por posição, sem expor os campos no relatório.

Baixe o repositório e abra [o painel local](pessoas/index.html) no navegador. O exemplo já vem preenchido. Use um objeto JSON ou uma lista com firstName, lastName, cpf, birthDate e phones. Datas aceitam DD-MM-AAAA e AAAA-MM-DD. Use **Fixar referência**, altere os parâmetros e clique em **Analisar** para comparar os indicadores.

Até 500 pessoas. A data de referência, a idade mínima e os conflitos entre registros são regras locais de triagem. O cálculo de CPF verifica apenas a estrutura e os dígitos. O arquivo de cenário contém os dados originais. A análise roda localmente e não altera a aplicação. Use dados fictícios. O CSV respeita a busca e a ordenação. O JSON inclui toda a entrada e os parâmetros.

Para testar o cálculo com Node.js 18 ou superior, execute `node --test pessoas/pessoas.test.cjs`.
