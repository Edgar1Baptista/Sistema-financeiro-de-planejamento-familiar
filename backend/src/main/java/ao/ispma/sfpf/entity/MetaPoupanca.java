package ao.ispma.sfpf.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "meta_poupanca")
public class MetaPoupanca {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String descricao;

    @Column(name = "valor_alvo", nullable = false, precision = 15, scale = 2)
    private BigDecimal valorAlvo;

    @Column(name = "valor_atual", nullable = false, precision = 15, scale = 2)
    private BigDecimal valorAtual = BigDecimal.ZERO;

    @Column(name = "data_inicio", nullable = false)
    private LocalDate dataInicio;

    @Column(name = "data_fim", nullable = false)
    private LocalDate dataFim;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_familia", nullable = false)
    private Familia familia;

    public MetaPoupanca() {}

    // Getters
    public Long getId() { return id; }
    public String getDescricao() { return descricao; }
    public BigDecimal getValorAlvo() { return valorAlvo; }
    public BigDecimal getValorAtual() { return valorAtual; }
    public LocalDate getDataInicio() { return dataInicio; }
    public LocalDate getDataFim() { return dataFim; }
    public Familia getFamilia() { return familia; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setDescricao(String descricao) { this.descricao = descricao; }
    public void setValorAlvo(BigDecimal valorAlvo) { this.valorAlvo = valorAlvo; }
    public void setValorAtual(BigDecimal valorAtual) { this.valorAtual = valorAtual; }
    public void setDataInicio(LocalDate dataInicio) { this.dataInicio = dataInicio; }
    public void setDataFim(LocalDate dataFim) { this.dataFim = dataFim; }
    public void setFamilia(Familia familia) { this.familia = familia; }

    // Business methods
    public double calcularProgresso() {
        if (valorAlvo == null || valorAlvo.compareTo(BigDecimal.ZERO) == 0) return 0;
        return valorAtual.doubleValue() / valorAlvo.doubleValue() * 100;
    }

    public boolean estaCompleta() {
        return valorAtual != null && valorAlvo != null
                && valorAtual.compareTo(valorAlvo) >= 0;
    }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final MetaPoupanca m = new MetaPoupanca();
        public Builder descricao(String v) { m.descricao = v; return this; }
        public Builder valorAlvo(BigDecimal v) { m.valorAlvo = v; return this; }
        public Builder valorAtual(BigDecimal v) { m.valorAtual = v; return this; }
        public Builder dataInicio(LocalDate v) { m.dataInicio = v; return this; }
        public Builder dataFim(LocalDate v) { m.dataFim = v; return this; }
        public Builder familia(Familia v) { m.familia = v; return this; }
        public MetaPoupanca build() { return m; }
    }
}
