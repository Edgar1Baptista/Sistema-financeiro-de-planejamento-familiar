package ao.ispma.sfpf.dto;

import ao.ispma.sfpf.entity.MetaPoupanca;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;

public class MetaDTO {

    // ── Request ──────────────────────────────────────────────
    public static class Request {
        @NotBlank private String descricao;
        @NotNull @DecimalMin("0.01") private BigDecimal valorAlvo;
        @NotNull private LocalDate dataInicio;
        @NotNull private LocalDate dataFim;

        public String getDescricao() { return descricao; }
        public void setDescricao(String v) { this.descricao = v; }
        public BigDecimal getValorAlvo() { return valorAlvo; }
        public void setValorAlvo(BigDecimal v) { this.valorAlvo = v; }
        public LocalDate getDataInicio() { return dataInicio; }
        public void setDataInicio(LocalDate v) { this.dataInicio = v; }
        public LocalDate getDataFim() { return dataFim; }
        public void setDataFim(LocalDate v) { this.dataFim = v; }
    }

    // ── Response ─────────────────────────────────────────────
    public static class Response {
        private Long id;
        private String descricao;
        private BigDecimal valorAlvo;
        private BigDecimal valorAtual;
        private double progresso;
        private LocalDate dataFim;
        private boolean completa;

        public Long getId() { return id; }
        public String getDescricao() { return descricao; }
        public BigDecimal getValorAlvo() { return valorAlvo; }
        public BigDecimal getValorAtual() { return valorAtual; }
        public double getProgresso() { return progresso; }
        public LocalDate getDataFim() { return dataFim; }
        public boolean isCompleta() { return completa; }

        public static Response from(MetaPoupanca m) {
            Response r = new Response();
            r.id        = m.getId();
            r.descricao = m.getDescricao();
            r.valorAlvo = m.getValorAlvo();
            r.valorAtual = m.getValorAtual();
            r.progresso = Math.round(m.calcularProgresso() * 10.0) / 10.0;
            r.dataFim   = m.getDataFim();
            r.completa  = m.estaCompleta();
            return r;
        }

        public static Builder builder() { return new Builder(); }
        public static class Builder {
            private final Response r = new Response();
            public Builder id(Long v) { r.id = v; return this; }
            public Builder descricao(String v) { r.descricao = v; return this; }
            public Builder valorAlvo(BigDecimal v) { r.valorAlvo = v; return this; }
            public Builder valorAtual(BigDecimal v) { r.valorAtual = v; return this; }
            public Builder progresso(double v) { r.progresso = v; return this; }
            public Builder dataFim(LocalDate v) { r.dataFim = v; return this; }
            public Builder completa(boolean v) { r.completa = v; return this; }
            public Response build() { return r; }
        }
    }
}
