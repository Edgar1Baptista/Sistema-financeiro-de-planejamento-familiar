package ao.ispma.sfpf.dto;

import java.math.BigDecimal;

public class DashboardDTO {

    public static class Response {
        private BigDecimal totalReceitas;
        private BigDecimal totalDespesas;
        private BigDecimal saldo;
        private long metasAtivas;
        private long alertasNaoLidos;

        public BigDecimal getTotalReceitas() { return totalReceitas; }
        public BigDecimal getTotalDespesas() { return totalDespesas; }
        public BigDecimal getSaldo() { return saldo; }
        public long getMetasAtivas() { return metasAtivas; }
        public long getAlertasNaoLidos() { return alertasNaoLidos; }

        public static Builder builder() { return new Builder(); }
        public static class Builder {
            private final Response r = new Response();
            public Builder totalReceitas(BigDecimal v) { r.totalReceitas = v; return this; }
            public Builder totalDespesas(BigDecimal v) { r.totalDespesas = v; return this; }
            public Builder saldo(BigDecimal v) { r.saldo = v; return this; }
            public Builder metasAtivas(long v) { r.metasAtivas = v; return this; }
            public Builder alertasNaoLidos(long v) { r.alertasNaoLidos = v; return this; }
            public Response build() { return r; }
        }
    }
}
