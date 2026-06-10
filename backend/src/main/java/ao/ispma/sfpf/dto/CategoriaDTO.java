package ao.ispma.sfpf.dto;

import ao.ispma.sfpf.entity.Categoria;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CategoriaDTO {

    // ── Request ──────────────────────────────────────────────
    public static class Request {
        @NotBlank private String nome;
        @NotNull  private Categoria.TipoCategoria tipo;
        private String icone;

        public String getNome() { return nome; }
        public void setNome(String v) { this.nome = v; }
        public Categoria.TipoCategoria getTipo() { return tipo; }
        public void setTipo(Categoria.TipoCategoria v) { this.tipo = v; }
        public String getIcone() { return icone; }
        public void setIcone(String v) { this.icone = v; }
    }

    // ── Response ─────────────────────────────────────────────
    public static class Response {
        private Long id;
        private String nome;
        private String tipo;
        private String icone;

        public Long getId() { return id; }
        public String getNome() { return nome; }
        public String getTipo() { return tipo; }
        public String getIcone() { return icone; }

        public static Response from(Categoria c) {
            Response r = new Response();
            r.id    = c.getId();
            r.nome  = c.getNome();
            r.tipo  = c.getTipo().name();
            r.icone = c.getIcone();
            return r;
        }

        public static Builder builder() { return new Builder(); }
        public static class Builder {
            private final Response r = new Response();
            public Builder id(Long v) { r.id = v; return this; }
            public Builder nome(String v) { r.nome = v; return this; }
            public Builder tipo(String v) { r.tipo = v; return this; }
            public Builder icone(String v) { r.icone = v; return this; }
            public Response build() { return r; }
        }
    }
}
