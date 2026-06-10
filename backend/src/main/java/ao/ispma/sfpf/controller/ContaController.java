package ao.ispma.sfpf.controller;

import ao.ispma.sfpf.dto.ContaDTO;
import ao.ispma.sfpf.entity.Utilizador;
import ao.ispma.sfpf.repository.UtilizadorRepository;
import ao.ispma.sfpf.service.ContaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contas")
public class ContaController {

    private final ContaService contaService;
    private final UtilizadorRepository uRepo;

    public ContaController(ContaService contaService, UtilizadorRepository uRepo) {
        this.contaService = contaService;
        this.uRepo = uRepo;
    }

    @GetMapping
    public ResponseEntity<List<ContaDTO.Response>> listar(
            @AuthenticationPrincipal UserDetails ud) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        return ResponseEntity.ok(contaService.listarPorFamilia(u.getFamilia().getId()));
    }

    @PostMapping
    public ResponseEntity<ContaDTO.Response> criar(
            @AuthenticationPrincipal UserDetails ud,
            @Valid @RequestBody ContaDTO.Request req) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(contaService.criar(req, u.getId()));
    }
}
