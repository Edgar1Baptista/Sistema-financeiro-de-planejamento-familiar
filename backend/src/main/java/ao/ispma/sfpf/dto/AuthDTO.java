package ao.ispma.sfpf.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthDTO {

    // ── LoginRequest ─────────────────────────────────────────
    public static class LoginRequest {
        @NotBlank @Email
        private String email;
        @NotBlank @Size(min = 6)
        private String senha;

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getSenha() { return senha; }
        public void setSenha(String senha) { this.senha = senha; }
    }

    // ── LoginResponse ────────────────────────────────────────
    public static class LoginResponse {
        private String token;
        private String nome;
        private String email;
        private String perfil;
        private Long familiaId;
        private Long utilizadorId;

        public String getToken() { return token; }
        public String getNome() { return nome; }
        public String getEmail() { return email; }
        public String getPerfil() { return perfil; }
        public Long getFamiliaId() { return familiaId; }
        public Long getUtilizadorId() { return utilizadorId; }

        public static Builder builder() { return new Builder(); }
        public static class Builder {
            private final LoginResponse r = new LoginResponse();
            public Builder token(String v) { r.token = v; return this; }
            public Builder nome(String v) { r.nome = v; return this; }
            public Builder email(String v) { r.email = v; return this; }
            public Builder perfil(String v) { r.perfil = v; return this; }
            public Builder familiaId(Long v) { r.familiaId = v; return this; }
            public Builder utilizadorId(Long v) { r.utilizadorId = v; return this; }
            public LoginResponse build() { return r; }
        }
    }

    // ── RegisterRequest ──────────────────────────────────────
    public static class RegisterRequest {
        @NotBlank private String nome;
        @NotBlank @Email private String email;
        @NotBlank @Size(min = 6) private String senha;
        @NotBlank private String nomeFamilia;

        public String getNome() { return nome; }
        public void setNome(String nome) { this.nome = nome; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getSenha() { return senha; }
        public void setSenha(String senha) { this.senha = senha; }
        public String getNomeFamilia() { return nomeFamilia; }
        public void setNomeFamilia(String nomeFamilia) { this.nomeFamilia = nomeFamilia; }
    }
}
