package ao.ispma.sfpf.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "transacao")
public class Transacao {

    public enum TipoTransacao { RECEITA, DESPESA }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String descricao;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal valor;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TipoTransacao tipo;

    @Column(nullable = false)
    private LocalDate data;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_categoria", nullable = false)
    private Categoria categoria;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_conta", nullable = false)
    private Conta conta;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_utilizador", nullable = false)
    private Utilizador utilizador;

    @Column(name = "criado_em", updatable = false)
    private LocalDateTime criadoEm = LocalDateTime.now();

    public Transacao() {}

    // Getters
    public Long getId() { return id; }
    public String getDescricao() { return descricao; }
    public BigDecimal getValor() { return valor; }
    public TipoTransacao getTipo() { return tipo; }
    public LocalDate getData() { return data; }
    public Categoria getCategoria() { return categoria; }
    public Conta getConta() { return conta; }
    public Utilizador getUtilizador() { return utilizador; }
    public LocalDateTime getCriadoEm() { return criadoEm; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setDescricao(String descricao) { this.descricao = descricao; }
    public void setValor(BigDecimal valor) { this.valor = valor; }
    public void setTipo(TipoTransacao tipo) { this.tipo = tipo; }
    public void setData(LocalDate data) { this.data = data; }
    public void setCategoria(Categoria categoria) { this.categoria = categoria; }
    public void setConta(Conta conta) { this.conta = conta; }
    public void setUtilizador(Utilizador utilizador) { this.utilizador = utilizador; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Transacao t = new Transacao();
        public Builder descricao(String v) { t.descricao = v; return this; }
        public Builder valor(BigDecimal v) { t.valor = v; return this; }
        public Builder tipo(TipoTransacao v) { t.tipo = v; return this; }
        public Builder data(LocalDate v) { t.data = v; return this; }
        public Builder categoria(Categoria v) { t.categoria = v; return this; }
        public Builder conta(Conta v) { t.conta = v; return this; }
        public Builder utilizador(Utilizador v) { t.utilizador = v; return this; }
        public Transacao build() { return t; }
    }
}
