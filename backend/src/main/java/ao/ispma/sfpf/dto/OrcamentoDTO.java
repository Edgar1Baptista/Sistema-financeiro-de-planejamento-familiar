package ao.ispma.sfpf.dto;

import ao.ispma.sfpf.entity.Orcamento;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public class OrcamentoDTO {

    // ── Request ──────────────────────────────────────────────
    public static class Request {
        @NotNull private BigDecimal valorLimite;
        @NotNull @Min(1) @Max(12) private Integer mes;
        @NotNull private Integer ano;
        @NotNull private Long idCategoria;

        public BigDecimal getValorLimite() { return valorLimite; }
        public void setValorLimite(BigDecimal v) { this.valorLimite = v; }
        public Integer getMes() { return mes; }
        public void setMes(Integer v) { this.mes = v; }
        public Integer getAno() { return ano; }
        public void setAno(Integer v) { this.ano = v; }
        public Long getIdCategoria() { return idCategoria; }
        public void setIdCategoria(Long v) { this.idCategoria = v; }
    }

    // ── Response ─────────────────────────────────────────────
    public static class Response {
        private Long id;
        private String categoria;
        private BigDecimal valorLimite;
        private BigDecimal gastoAtual;
        private double percentagemGasta;
        private int mes;
        private int ano;

        public Long getId() { return id; }
        public String getCategoria() { return categoria; }
        public BigDecimal getValorLimite() { return valorLimite; }
        public BigDecimal getGastoAtual() { return gastoAtual; }
        public double getPercentagemGasta() { return percentagemGasta; }
        public int getMes() { return mes; }
        public int getAno() { return ano; }

        public static Response from(Orcamento o, BigDecimal gasto) {
            BigDecimal g = gasto != null ? gasto : BigDecimal.ZERO;
            double pct = o.getValorLimite().compareTo(BigDecimal.ZERO) == 0 ? 0
                    : g.doubleValue() / o.getValorLimite().doubleValue() * 100;
            Response r = new Response();
            r.id                = o.getId();
            r.categoria         = o.getCategoria().getNome();
            r.valorLimite       = o.getValorLimite();
            r.gastoAtual        = g;
            r.percentagemGasta  = Math.round(pct * 10.0) / 10.0;
            r.mes               = o.getMes();
            r.ano               = o.getAno();
            return r;
        }

        public static Builder builder() { return new Builder(); }
        public static class Builder {
            private final Response r = new Response();
            public Builder id(Long v) { r.id = v; return this; }
            public Builder categoria(String v) { r.categoria = v; return this; }
            public Builder valorLimite(BigDecimal v) { r.valorLimite = v; return this; }
            public Builder gastoAtual(BigDecimal v) { r.gastoAtual = v; return this; }
            public Builder percentagemGasta(double v) { r.percentagemGasta = v; return this; }
            public Builder mes(int v) { r.mes = v; return this; }
            public Builder ano(int v) { r.ano = v; return this; }
            public Response build() { return r; }
        }
    }
}
