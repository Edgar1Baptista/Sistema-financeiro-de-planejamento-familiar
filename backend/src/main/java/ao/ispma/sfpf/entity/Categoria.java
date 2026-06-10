package ao.ispma.sfpf.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "categoria")
public class Categoria {

    public enum TipoCategoria { RECEITA, DESPESA }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 80)
    private String nome;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TipoCategoria tipo;

    @Column(length = 60)
    private String icone = "tag";

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_familia", nullable = false)
    private Familia familia;

    public Categoria() {}

    // Getters
    public Long getId() { return id; }
    public String getNome() { return nome; }
    public TipoCategoria getTipo() { return tipo; }
    public String getIcone() { return icone; }
    public Familia getFamilia() { return familia; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setNome(String nome) { this.nome = nome; }
    public void setTipo(TipoCategoria tipo) { this.tipo = tipo; }
    public void setIcone(String icone) { this.icone = icone; }
    public void setFamilia(Familia familia) { this.familia = familia; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Categoria c = new Categoria();
        public Builder nome(String v) { c.nome = v; return this; }
        public Builder tipo(TipoCategoria v) { c.tipo = v; return this; }
        public Builder icone(String v) { c.icone = v; return this; }
        public Builder familia(Familia v) { c.familia = v; return this; }
        public Categoria build() { return c; }
    }
}
