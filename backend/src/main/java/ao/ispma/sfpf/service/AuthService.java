package ao.ispma.sfpf.service;

import ao.ispma.sfpf.dto.AuthDTO;
import ao.ispma.sfpf.entity.Familia;
import ao.ispma.sfpf.entity.Utilizador;
import ao.ispma.sfpf.repository.FamiliaRepository;
import ao.ispma.sfpf.repository.UtilizadorRepository;
import ao.ispma.sfpf.security.JwtUtil;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UtilizadorRepository utilizadorRepo;
    private final FamiliaRepository familiaRepo;
    private final AuthenticationManager authManager;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;

    public AuthService(UtilizadorRepository utilizadorRepo,
                       FamiliaRepository familiaRepo,
                       AuthenticationManager authManager,
                       PasswordEncoder encoder,
                       JwtUtil jwtUtil) {
        this.utilizadorRepo = utilizadorRepo;
        this.familiaRepo    = familiaRepo;
        this.authManager    = authManager;
        this.encoder        = encoder;
        this.jwtUtil        = jwtUtil;
    }

    public AuthDTO.LoginResponse login(AuthDTO.LoginRequest req) {
        authManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.getEmail(), req.getSenha()));
        Utilizador u = utilizadorRepo.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("Utilizador não encontrado"));
        String token = jwtUtil.generateToken(
                u.getEmail(), u.getId(), u.getPerfil().name());
        return AuthDTO.LoginResponse.builder()
                .token(token)
                .nome(u.getNome())
                .email(u.getEmail())
                .perfil(u.getPerfil().name())
                .familiaId(u.getFamilia().getId())
                .utilizadorId(u.getId())
                .build();
    }

    @Transactional
    public AuthDTO.LoginResponse register(AuthDTO.RegisterRequest req) {
        if (utilizadorRepo.existsByEmail(req.getEmail()))
            throw new RuntimeException("Email já registado");
        Familia familia = familiaRepo.save(
                Familia.builder()
                        .nomeFamilia(req.getNomeFamilia())
                        .moedaPadrao("AOA")
                        .build());
        Utilizador u = utilizadorRepo.save(
                Utilizador.builder()
                        .nome(req.getNome())
                        .email(req.getEmail())
                        .senhaHash(encoder.encode(req.getSenha()))
                        .perfil(Utilizador.Perfil.ADMIN)
                        .familia(familia)
                        .build());
        String token = jwtUtil.generateToken(
                u.getEmail(), u.getId(), u.getPerfil().name());
        return AuthDTO.LoginResponse.builder()
                .token(token)
                .nome(u.getNome())
                .email(u.getEmail())
                .perfil(u.getPerfil().name())
                .familiaId(familia.getId())
                .utilizadorId(u.getId())
                .build();
    }
}
