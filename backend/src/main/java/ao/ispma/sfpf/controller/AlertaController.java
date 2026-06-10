package ao.ispma.sfpf.controller;

import ao.ispma.sfpf.dto.AlertaDTO;
import ao.ispma.sfpf.entity.Utilizador;
import ao.ispma.sfpf.repository.UtilizadorRepository;
import ao.ispma.sfpf.service.AlertaService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alertas")
public class AlertaController {

    private final AlertaService alertaService;
    private final UtilizadorRepository uRepo;

    public AlertaController(AlertaService alertaService, UtilizadorRepository uRepo) {
        this.alertaService = alertaService;
        this.uRepo = uRepo;
    }

    @GetMapping
    public ResponseEntity<List<AlertaDTO.Response>> listar(
            @AuthenticationPrincipal UserDetails ud) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        return ResponseEntity.ok(alertaService.listar(u.getId()));
    }

    @PatchMapping("/{id}/lido")
    public ResponseEntity<Void> marcarLido(@PathVariable Long id) {
        alertaService.marcarLido(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/lidos")
    public ResponseEntity<Void> marcarTodosLidos(
            @AuthenticationPrincipal UserDetails ud) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        alertaService.marcarTodosLidos(u.getId());
        return ResponseEntity.noContent().build();
    }
}
