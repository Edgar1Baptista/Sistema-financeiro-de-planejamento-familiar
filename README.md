# SFPF — Sistema Financeiro de Planeamento Familiar
**Instituto Superior Politécnico Metropolitano de Angola**  
Grupo 15 · Arquitectura e Modelagem de Sistemas  
José Afonso (Líder) · José Da Silva (Analista) · Edgar Da Conceição (Redador)

---

## Estrutura do Projecto

```
SFPF/
├── database/
│   └── schema.sql              ← DDL completo + dados de demonstração
│
├── backend/                    ← Spring Boot 3.2 · Java 17
│   ├── pom.xml
│   └── src/main/java/ao/ispma/sfpf/
│       ├── SfpfApplication.java
│       ├── config/             SecurityConfig.java
│       ├── entity/             Familia, Utilizador, Conta, Transacao,
│       │                       Categoria, Orcamento, MetaPoupanca, Alerta
│       ├── repository/         8 interfaces JPA com queries JPQL
│       ├── dto/                AuthDTO, TransacaoDTO, OrcamentoDTO,
│       │                       MetaDTO, DashboardDTO, CategoriaDTO,
│       │                       AlertaDTO, ContaDTO
│       ├── service/            AuthService, TransacaoService,
│       │                       OrcamentoService, MetaService,
│       │                       DashboardService, CategoriaService,
│       │                       AlertaService, ContaService
│       ├── controller/         8 REST Controllers
│       └── security/           JwtUtil, JwtAuthFilter,
│                               SfpfUserDetailsService
│
└── frontend/                   ← React 18 · Vite · Tailwind CSS
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── src/
        ├── App.jsx             Rotas principais
        ├── main.jsx
        ├── index.css           Tailwind + estilos globais
        ├── api/client.js       Axios + interceptor JWT
        ├── context/AuthContext Gestão de estado de autenticação
        ├── components/
        │   ├── layout/Layout   Sidebar + navegação
        │   └── ui/             StatCard, Modal, ProgressBar, etc.
        └── pages/
            ├── Auth/           Login + Registo
            ├── Dashboard/      Métricas + gráficos
            ├── Transacoes/     CRUD completo + filtros
            ├── Orcamentos/     CRUD + barras de progresso
            ├── Metas/          CRUD + depósito progressivo
            ├── Relatorios/     Gráficos Pie, Bar, Line + tabela
            │   └── Alertas     Centro de notificações
            ├── Contas/         Contas bancárias + saldo total
            └── Membros/        Utilizadores + permissões
```

---

## Pré-requisitos

| Ferramenta | Versão mínima |
|------------|---------------|
| Java (JDK) | 17            |
| Maven      | 3.9           |
| Node.js    | 20            |
| MySQL      | 8.0           |

---

## Instalação passo a passo

### 1 — Base de dados MySQL

```sql
-- Execute como root no MySQL
CREATE USER 'sfpf_user'@'localhost' IDENTIFIED BY 'sfpf_pass';
CREATE DATABASE sfpf CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
GRANT ALL PRIVILEGES ON sfpf.* TO 'sfpf_user'@'localhost';
FLUSH PRIVILEGES;
```

```bash
# Carregue o schema e os dados de demonstração
mysql -u sfpf_user -psfpf_pass sfpf < database/schema.sql
```

---

### 2 — Backend Spring Boot

```bash
cd backend

# Executar directamente
mvn spring-boot:run

# OU gerar JAR e executar
mvn clean package -DskipTests
java -jar target/sfpf-backend-1.0.0.jar
```

O servidor arranca em **http://localhost:8080**

#### Configuração da base de dados
Ficheiro: `backend/src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/sfpf?useSSL=false&serverTimezone=Africa/Luanda&allowPublicKeyRetrieval=true
spring.datasource.username=sfpf_user
spring.datasource.password=sfpf_pass
```

---

### 3 — Frontend React

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento (proxy → :8080)
npm run dev

# Compilar para produção
npm run build
```

O frontend arranca em **http://localhost:3000**

---

## Credenciais de demonstração

| Email          | Senha    | Perfil    |
|----------------|----------|-----------|
| jose@sfpf.ao   | admin123 | ADMIN     |
| maria@sfpf.ao  | admin123 | MEMBRO    |
| pedro@sfpf.ao  | admin123 | CONVIDADO |

---

## API REST — Endpoints

### Autenticação (público)
```
POST  /api/auth/login           { email, senha }
POST  /api/auth/register        { nome, email, senha, nomeFamilia }
```

### Dashboard
```
GET   /api/dashboard?mes=5&ano=2026
```

### Transacções
```
GET   /api/transacoes                   (todas da família)
GET   /api/transacoes?mes=5&ano=2026    (por mês)
POST  /api/transacoes                   { descricao, valor, tipo, data, idCategoria, idConta }
DEL   /api/transacoes/{id}
```

### Orçamentos
```
GET   /api/orcamentos?mes=5&ano=2026
POST  /api/orcamentos                   { valorLimite, mes, ano, idCategoria }
PUT   /api/orcamentos/{id}              { valorLimite }
DEL   /api/orcamentos/{id}
```

### Metas de Poupança
```
GET   /api/metas
POST  /api/metas                        { descricao, valorAlvo, dataInicio, dataFim }
PATCH /api/metas/{id}/depositar?valor=5000
DEL   /api/metas/{id}
```

### Categorias
```
GET   /api/categorias
POST  /api/categorias                   { nome, tipo, icone }
```

### Contas Bancárias
```
GET   /api/contas
POST  /api/contas                       { nomeConta, tipo, saldoInicial }
```

### Alertas
```
GET   /api/alertas
PATCH /api/alertas/{id}/lido
PATCH /api/alertas/lidos                (marcar todos como lidos)
```

---

## Arquitectura (conforme documento SFPF)

```
CAMADA 1 · APRESENTAÇÃO
  React 18 + Vite + Tailwind CSS + Recharts
  Autenticação via JWT em localStorage
         ↕ HTTP · API RESTful · Bearer Token
CAMADA 2 · LÓGICA DE NEGÓCIO
  Spring Boot 3.2 · Padrão MVC
  [Auth][Orçamentos][Transacções][Relatórios][Metas][Alertas]
         ↕ Spring Data JPA · Hibernate ORM
CAMADA 3 · ACESSO A DADOS
  MySQL 8.0 · 8 tabelas relacionadas
```

## Requisitos cobertos

| Código | Requisito                              | Estado |
|--------|----------------------------------------|--------|
| RF-01  | Autenticação por perfis                | ✅     |
| RF-02  | Registo de receitas e despesas         | ✅     |
| RF-03  | Categorias personalizadas              | ✅     |
| RF-04  | Relatórios com gráficos                | ✅     |
| RF-05  | Orçamentos mensais por categoria       | ✅     |
| RF-06  | Alertas automáticos 80% e 100%         | ✅     |
| RF-07  | Metas de poupança                      | ✅     |
| RF-08  | Dashboard em tempo real                | ✅     |
| RF-09  | Exportação PDF/Excel                   | ⚙️     |
| RF-10  | Múltiplos membros com controlo acessos | ✅     |
| RF-11  | Histórico pesquisável de transacções   | ✅     |
| RF-12  | Gestão de contas bancárias             | ✅     |
