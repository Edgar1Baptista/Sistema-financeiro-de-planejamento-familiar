package ao.ispma.sfpf.security;

import ao.ispma.sfpf.entity.Utilizador;
import ao.ispma.sfpf.repository.UtilizadorRepository;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SfpfUserDetailsService implements UserDetailsService {

    private final UtilizadorRepository repo;

    public SfpfUserDetailsService(UtilizadorRepository repo) {
        this.repo = repo;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Utilizador u = repo.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "Utilizador não encontrado: " + email));
        List<GrantedAuthority> authorities =
                List.of(new SimpleGrantedAuthority("ROLE_" + u.getPerfil().name()));
        return new User(u.getEmail(), u.getSenhaHash(), authorities);
    }
}
