package ao.ispma.sfpf.dto;

import ao.ispma.sfpf.entity.Conta;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public class ContaDTO {

    // ── Request ──────────────────────────────────────────────
    public static class Request {
        @NotBlank private String nomeConta;
        @NotNull  private Conta.TipoConta tipo;
        private BigDecimal saldoInicial = BigDecimal.ZERO;

        public String getNomeConta() { return nomeConta; }
        public void setNomeConta(String v) { this.nomeConta = v; }
        public Conta.TipoConta getTipo() { return tipo; }
        public void setTipo(Conta.TipoConta v) { this.tipo = v; }
        public BigDecimal getSaldoInicial() { return saldoInicial != null ? saldoInicial : BigDecimal.ZERO; }
        public void setSaldoInicial(BigDecimal v) { this.saldoInicial = v; }
    }

    // ── Response ─────────────────────────────────────────────
    public static class Response {
        private Long id;
        private String nomeConta;
        private String tipo;
        private BigDecimal saldoAtual;
        private String utilizador;

        public Long getId() { return id; }
        public String getNomeConta() { return nomeConta; }
        public String getTipo() { return tipo; }
        public BigDecimal getSaldoAtual() { return saldoAtual; }
        public String getUtilizador() { return utilizador; }

        public static Response from(Conta c) {
            Response r = new Response();
            r.id         = c.getId();
            r.nomeConta  = c.getNomeConta();
            r.tipo       = c.getTipo().name();
            r.saldoAtual = c.getSaldoAtual();
            r.utilizador = c.getUtilizador().getNome();
            return r;
        }

        public static Builder builder() { return new Builder(); }
        public static class Builder {
            private final Response r = new Response();
            public Builder id(Long v) { r.id = v; return this; }
            public Builder nomeConta(String v) { r.nomeConta = v; return this; }
            public Builder tipo(String v) { r.tipo = v; return this; }
            public Builder saldoAtual(BigDecimal v) { r.saldoAtual = v; return this; }
            public Builder utilizador(String v) { r.utilizador = v; return this; }
            public Response build() { return r; }
        }
    }
}
