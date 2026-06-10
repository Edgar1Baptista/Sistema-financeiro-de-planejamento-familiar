package ao.ispma.sfpf.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "orcamento",
    uniqueConstraints = @UniqueConstraint(
        columnNames = {"mes","ano","id_categoria","id_familia"}))
public class Orcamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "valor_limite", nullable = false, precision = 15, scale = 2)
    private BigDecimal valorLimite;

    @Column(nullable = false)
    private int mes;

    @Column(nullable = false)
    private int ano;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_categoria", nullable = false)
    private Categoria categoria;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_familia", nullable = false)
    private Familia familia;

    public Orcamento() {}

    // Getters
    public Long getId() { return id; }
    public BigDecimal getValorLimite() { return valorLimite; }
    public Integer getMes() { return mes; }
    public Integer getAno() { return ano; }
    public Categoria getCategoria() { return categoria; }
    public Familia getFamilia() { return familia; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setValorLimite(BigDecimal valorLimite) { this.valorLimite = valorLimite; }
    public void setMes(Integer mes) { this.mes = mes; }
    public void setAno(Integer ano) { this.ano = ano; }
    public void setCategoria(Categoria categoria) { this.categoria = categoria; }
    public void setFamilia(Familia familia) { this.familia = familia; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Orcamento o = new Orcamento();
        public Builder valorLimite(BigDecimal v) { o.valorLimite = v; return this; }
        public Builder mes(Integer v) { o.mes = v; return this; }
        public Builder ano(Integer v) { o.ano = v; return this; }
        public Builder categoria(Categoria v) { o.categoria = v; return this; }
        public Builder familia(Familia v) { o.familia = v; return this; }
        public Orcamento build() { return o; }
    }
}
