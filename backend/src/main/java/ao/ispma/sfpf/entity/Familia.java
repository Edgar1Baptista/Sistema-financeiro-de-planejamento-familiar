package ao.ispma.sfpf.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "familia")
public class Familia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nome_familia", nullable = false, length = 150)
    private String nomeFamilia;

    @Column(name = "moeda_padrao", nullable = false, length = 10)
    private String moedaPadrao = "AOA";

    @Column(name = "data_criacao", updatable = false)
    private LocalDateTime dataCriacao = LocalDateTime.now();

    @OneToMany(mappedBy = "familia", cascade = CascadeType.ALL)
    private List<Utilizador> utilizadores;

    @OneToMany(mappedBy = "familia", cascade = CascadeType.ALL)
    private List<Categoria> categorias;

    @OneToMany(mappedBy = "familia", cascade = CascadeType.ALL)
    private List<Orcamento> orcamentos;

    @OneToMany(mappedBy = "familia", cascade = CascadeType.ALL)
    private List<MetaPoupanca> metas;

    public Familia() {}

    // Getters
    public Long getId() { return id; }
    public String getNomeFamilia() { return nomeFamilia; }
    public String getMoedaPadrao() { return moedaPadrao; }
    public LocalDateTime getDataCriacao() { return dataCriacao; }
    public List<Utilizador> getUtilizadores() { return utilizadores; }
    public List<Categoria> getCategorias() { return categorias; }
    public List<Orcamento> getOrcamentos() { return orcamentos; }
    public List<MetaPoupanca> getMetas() { return metas; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setNomeFamilia(String nomeFamilia) { this.nomeFamilia = nomeFamilia; }
    public void setMoedaPadrao(String moedaPadrao) { this.moedaPadrao = moedaPadrao; }
    public void setDataCriacao(LocalDateTime dataCriacao) { this.dataCriacao = dataCriacao; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Familia f = new Familia();
        public Builder nomeFamilia(String v) { f.nomeFamilia = v; return this; }
        public Builder moedaPadrao(String v) { f.moedaPadrao = v; return this; }
        public Familia build() { return f; }
    }
}
