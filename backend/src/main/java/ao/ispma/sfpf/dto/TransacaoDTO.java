package ao.ispma.sfpf.dto;

import ao.ispma.sfpf.entity.Transacao;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class TransacaoDTO {

    // ── Request ──────────────────────────────────────────────
    public static class Request {
        @NotBlank private String descricao;
        @NotNull @DecimalMin("0.01") private BigDecimal valor;
        @NotNull private Transacao.TipoTransacao tipo;
        @NotNull private LocalDate data;
        @NotNull private Long idCategoria;
        @NotNull private Long idConta;

        public String getDescricao() { return descricao; }
        public void setDescricao(String v) { this.descricao = v; }
        public BigDecimal getValor() { return valor; }
        public void setValor(BigDecimal v) { this.valor = v; }
        public Transacao.TipoTransacao getTipo() { return tipo; }
        public void setTipo(Transacao.TipoTransacao v) { this.tipo = v; }
        public LocalDate getData() { return data; }
        public void setData(LocalDate v) { this.data = v; }
        public Long getIdCategoria() { return idCategoria; }
        public void setIdCategoria(Long v) { this.idCategoria = v; }
        public Long getIdConta() { return idConta; }
        public void setIdConta(Long v) { this.idConta = v; }
    }

    // ── Response ─────────────────────────────────────────────
    public static class Response {
        private Long id;
        private String descricao;
        private BigDecimal valor;
        private String tipo;
        private LocalDate data;
        private String categoria;
        private String conta;
        private String utilizador;
        private LocalDateTime criadoEm;

        public Long getId() { return id; }
        public String getDescricao() { return descricao; }
        public BigDecimal getValor() { return valor; }
        public String getTipo() { return tipo; }
        public LocalDate getData() { return data; }
        public String getCategoria() { return categoria; }
        public String getConta() { return conta; }
        public String getUtilizador() { return utilizador; }
        public LocalDateTime getCriadoEm() { return criadoEm; }

        public static Response from(Transacao t) {
            Response r = new Response();
            r.id         = t.getId();
            r.descricao  = t.getDescricao();
            r.valor      = t.getValor();
            r.tipo       = t.getTipo().name();
            r.data       = t.getData();
            r.categoria  = t.getCategoria().getNome();
            r.conta      = t.getConta().getNomeConta();
            r.utilizador = t.getUtilizador().getNome();
            r.criadoEm   = t.getCriadoEm();
            return r;
        }

        public static Builder builder() { return new Builder(); }
        public static class Builder {
            private final Response r = new Response();
            public Builder id(Long v) { r.id = v; return this; }
            public Builder descricao(String v) { r.descricao = v; return this; }
            public Builder valor(BigDecimal v) { r.valor = v; return this; }
            public Builder tipo(String v) { r.tipo = v; return this; }
            public Builder data(LocalDate v) { r.data = v; return this; }
            public Builder categoria(String v) { r.categoria = v; return this; }
            public Builder conta(String v) { r.conta = v; return this; }
            public Builder utilizador(String v) { r.utilizador = v; return this; }
            public Builder criadoEm(LocalDateTime v) { r.criadoEm = v; return this; }
            public Response build() { return r; }
        }
    }
}
