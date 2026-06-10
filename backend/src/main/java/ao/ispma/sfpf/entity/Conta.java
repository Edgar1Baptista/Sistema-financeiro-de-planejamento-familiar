package ao.ispma.sfpf.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "conta")
public class Conta {

    public enum TipoConta { BANCARIA, DINHEIRO, DIGITAL }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nome_conta", nullable = false, length = 120)
    private String nomeConta;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TipoConta tipo;

    @Column(name = "saldo_atual", nullable = false, precision = 15, scale = 2)
    private BigDecimal saldoAtual = BigDecimal.ZERO;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_utilizador", nullable = false)
    private Utilizador utilizador;

    public Conta() {}

    // Getters
    public Long getId() { return id; }
    public String getNomeConta() { return nomeConta; }
    public TipoConta getTipo() { return tipo; }
    public BigDecimal getSaldoAtual() { return saldoAtual; }
    public Utilizador getUtilizador() { return utilizador; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setNomeConta(String nomeConta) { this.nomeConta = nomeConta; }
    public void setTipo(TipoConta tipo) { this.tipo = tipo; }
    public void setSaldoAtual(BigDecimal saldoAtual) { this.saldoAtual = saldoAtual; }
    public void setUtilizador(Utilizador utilizador) { this.utilizador = utilizador; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Conta c = new Conta();
        public Builder nomeConta(String v) { c.nomeConta = v; return this; }
        public Builder tipo(TipoConta v) { c.tipo = v; return this; }
        public Builder saldoAtual(BigDecimal v) { c.saldoAtual = v; return this; }
        public Builder utilizador(Utilizador v) { c.utilizador = v; return this; }
        public Conta build() { return c; }
    }
}
