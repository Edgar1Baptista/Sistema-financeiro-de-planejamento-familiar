package ao.ispma.sfpf.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "alerta")
public class Alerta {

    public enum TipoAlerta { ORCAMENTO_80, ORCAMENTO_100, META_CONCLUIDA, INFO }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 300)
    private String mensagem;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TipoAlerta tipo;

    @Column(name = "data_envio", updatable = false)
    private LocalDateTime dataEnvio = LocalDateTime.now();

    @Column(nullable = false)
    private boolean lido = false;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_utilizador", nullable = false)
    private Utilizador utilizador;

    public Alerta() {}

    // Getters
    public Long getId() { return id; }
    public String getMensagem() { return mensagem; }
    public TipoAlerta getTipo() { return tipo; }
    public LocalDateTime getDataEnvio() { return dataEnvio; }
    public boolean isLido() { return lido; }
    public Utilizador getUtilizador() { return utilizador; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setMensagem(String mensagem) { this.mensagem = mensagem; }
    public void setTipo(TipoAlerta tipo) { this.tipo = tipo; }
    public void setDataEnvio(LocalDateTime dataEnvio) { this.dataEnvio = dataEnvio; }
    public void setLido(boolean lido) { this.lido = lido; }
    public void setUtilizador(Utilizador utilizador) { this.utilizador = utilizador; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Alerta a = new Alerta();
        public Builder mensagem(String v) { a.mensagem = v; return this; }
        public Builder tipo(TipoAlerta v) { a.tipo = v; return this; }
        public Builder lido(boolean v) { a.lido = v; return this; }
        public Builder utilizador(Utilizador v) { a.utilizador = v; return this; }
        public Alerta build() { return a; }
    }
}
