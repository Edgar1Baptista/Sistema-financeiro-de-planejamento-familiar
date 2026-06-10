package ao.ispma.sfpf.controller;

import ao.ispma.sfpf.dto.OrcamentoDTO;
import ao.ispma.sfpf.entity.Utilizador;
import ao.ispma.sfpf.repository.UtilizadorRepository;
import ao.ispma.sfpf.service.OrcamentoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/orcamentos")
public class OrcamentoController {

    private final OrcamentoService orcService;
    private final UtilizadorRepository uRepo;

    public OrcamentoController(OrcamentoService orcService, UtilizadorRepository uRepo) {
        this.orcService = orcService;
        this.uRepo = uRepo;
    }

    @GetMapping
    public ResponseEntity<List<OrcamentoDTO.Response>> listar(
            @AuthenticationPrincipal UserDetails ud,
            @RequestParam(defaultValue = "0") int mes,
            @RequestParam(defaultValue = "0") int ano) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        int m = mes == 0 ? LocalDate.now().getMonthValue() : mes;
        int a = ano == 0 ? LocalDate.now().getYear() : ano;
        return ResponseEntity.ok(orcService.listarPorMes(u.getFamilia().getId(), m, a));
    }

    @PostMapping
    public ResponseEntity<OrcamentoDTO.Response> criar(
            @AuthenticationPrincipal UserDetails ud,
            @Valid @RequestBody OrcamentoDTO.Request req) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(orcService.criar(req, u.getFamilia().getId()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<OrcamentoDTO.Response> atualizar(
            @PathVariable Long id, @Valid @RequestBody OrcamentoDTO.Request req) {
        return ResponseEntity.ok(orcService.atualizar(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        orcService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
