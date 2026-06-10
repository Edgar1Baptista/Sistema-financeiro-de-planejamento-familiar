package ao.ispma.sfpf.dto;

import ao.ispma.sfpf.entity.Alerta;
import java.time.LocalDateTime;

public class AlertaDTO {

    public static class Response {
        private Long id;
        private String mensagem;
        private String tipo;
        private LocalDateTime dataEnvio;
        private boolean lido;

        public Long getId() { return id; }
        public String getMensagem() { return mensagem; }
        public String getTipo() { return tipo; }
        public LocalDateTime getDataEnvio() { return dataEnvio; }
        public boolean isLido() { return lido; }

        public static Response from(Alerta a) {
            Response r = new Response();
            r.id        = a.getId();
            r.mensagem  = a.getMensagem();
            r.tipo      = a.getTipo().name();
            r.dataEnvio = a.getDataEnvio();
            r.lido      = a.isLido();
            return r;
        }

        public static Builder builder() { return new Builder(); }
        public static class Builder {
            private final Response r = new Response();
            public Builder id(Long v) { r.id = v; return this; }
            public Builder mensagem(String v) { r.mensagem = v; return this; }
            public Builder tipo(String v) { r.tipo = v; return this; }
            public Builder dataEnvio(LocalDateTime v) { r.dataEnvio = v; return this; }
            public Builder lido(boolean v) { r.lido = v; return this; }
            public Response build() { return r; }
        }
    }
}
