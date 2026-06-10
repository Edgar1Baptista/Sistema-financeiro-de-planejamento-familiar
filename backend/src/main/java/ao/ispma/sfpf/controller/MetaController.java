package ao.ispma.sfpf.controller;

import ao.ispma.sfpf.dto.MetaDTO;
import ao.ispma.sfpf.entity.Utilizador;
import ao.ispma.sfpf.repository.UtilizadorRepository;
import ao.ispma.sfpf.service.MetaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/metas")
public class MetaController {

    private final MetaService metaService;
    private final UtilizadorRepository uRepo;

    public MetaController(MetaService metaService, UtilizadorRepository uRepo) {
        this.metaService = metaService;
        this.uRepo = uRepo;
    }

    @GetMapping
    public ResponseEntity<List<MetaDTO.Response>> listar(
            @AuthenticationPrincipal UserDetails ud) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        return ResponseEntity.ok(metaService.listar(u.getFamilia().getId()));
    }

    @PostMapping
    public ResponseEntity<MetaDTO.Response> criar(
            @AuthenticationPrincipal UserDetails ud,
            @Valid @RequestBody MetaDTO.Request req) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(metaService.criar(req, u.getFamilia().getId()));
    }

    @PatchMapping("/{id}/depositar")
    public ResponseEntity<MetaDTO.Response> depositar(
            @PathVariable Long id, @RequestParam BigDecimal valor) {
        return ResponseEntity.ok(metaService.adicionarValor(id, valor));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        metaService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
