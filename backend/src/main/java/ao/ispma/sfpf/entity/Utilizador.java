package ao.ispma.sfpf.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "utilizador")
public class Utilizador {

    public enum Perfil { ADMIN, MEMBRO, CONVIDADO }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String nome;

    @Column(nullable = false, unique = true, length = 120)
    private String email;

    @Column(name = "senha_hash", nullable = false)
    private String senhaHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Perfil perfil = Perfil.MEMBRO;

    @Column(nullable = false)
    private boolean ativo = true;

    @Column(name = "criado_em", updatable = false)
    private LocalDateTime criadoEm = LocalDateTime.now();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_familia", nullable = false)
    private Familia familia;

    @OneToMany(mappedBy = "utilizador", cascade = CascadeType.ALL)
    private List<Conta> contas;

    @OneToMany(mappedBy = "utilizador", cascade = CascadeType.ALL)
    private List<Transacao> transacoes;

    @OneToMany(mappedBy = "utilizador", cascade = CascadeType.ALL)
    private List<Alerta> alertas;

    public Utilizador() {}

    // Getters
    public Long getId() { return id; }
    public String getNome() { return nome; }
    public String getEmail() { return email; }
    public String getSenhaHash() { return senhaHash; }
    public Perfil getPerfil() { return perfil; }
    public boolean isAtivo() { return ativo; }
    public LocalDateTime getCriadoEm() { return criadoEm; }
    public Familia getFamilia() { return familia; }
    public List<Conta> getContas() { return contas; }
    public List<Transacao> getTransacoes() { return transacoes; }
    public List<Alerta> getAlertas() { return alertas; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setNome(String nome) { this.nome = nome; }
    public void setEmail(String email) { this.email = email; }
    public void setSenhaHash(String senhaHash) { this.senhaHash = senhaHash; }
    public void setPerfil(Perfil perfil) { this.perfil = perfil; }
    public void setAtivo(boolean ativo) { this.ativo = ativo; }
    public void setFamilia(Familia familia) { this.familia = familia; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Utilizador u = new Utilizador();
        public Builder nome(String v) { u.nome = v; return this; }
        public Builder email(String v) { u.email = v; return this; }
        public Builder senhaHash(String v) { u.senhaHash = v; return this; }
        public Builder perfil(Perfil v) { u.perfil = v; return this; }
        public Builder ativo(boolean v) { u.ativo = v; return this; }
        public Builder familia(Familia v) { u.familia = v; return this; }
        public Utilizador build() { return u; }
    }
}
