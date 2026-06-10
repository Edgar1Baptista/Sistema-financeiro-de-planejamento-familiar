package ao.ispma.sfpf.controller;

import ao.ispma.sfpf.dto.TransacaoDTO;
import ao.ispma.sfpf.entity.Utilizador;
import ao.ispma.sfpf.repository.UtilizadorRepository;
import ao.ispma.sfpf.service.TransacaoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transacoes")
public class TransacaoController {

    private final TransacaoService txService;
    private final UtilizadorRepository uRepo;

    public TransacaoController(TransacaoService txService,
                               UtilizadorRepository uRepo) {
        this.txService = txService;
        this.uRepo = uRepo;
    }

    @GetMapping
    public ResponseEntity<List<TransacaoDTO.Response>> listar(
            @AuthenticationPrincipal UserDetails ud,
            @RequestParam(required = false) Integer mes,
            @RequestParam(required = false) Integer ano) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        Long familiaId = u.getFamilia().getId();
        if (mes != null && ano != null)
            return ResponseEntity.ok(txService.listarPorMes(familiaId, mes, ano));
        return ResponseEntity.ok(txService.listarPorFamilia(familiaId));
    }

    @PostMapping
    public ResponseEntity<TransacaoDTO.Response> criar(
            @AuthenticationPrincipal UserDetails ud,
            @Valid @RequestBody TransacaoDTO.Request req) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(txService.criar(req, u.getId()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        txService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
