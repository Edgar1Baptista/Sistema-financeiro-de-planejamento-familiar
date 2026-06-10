package ao.ispma.sfpf.controller;

import ao.ispma.sfpf.dto.DashboardDTO;
import ao.ispma.sfpf.entity.Utilizador;
import ao.ispma.sfpf.repository.UtilizadorRepository;
import ao.ispma.sfpf.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;
    private final UtilizadorRepository uRepo;

    public DashboardController(DashboardService dashboardService,
                               UtilizadorRepository uRepo) {
        this.dashboardService = dashboardService;
        this.uRepo = uRepo;
    }

    @GetMapping
    public ResponseEntity<DashboardDTO.Response> resumo(
            @AuthenticationPrincipal UserDetails ud,
            @RequestParam(defaultValue = "0") int mes,
            @RequestParam(defaultValue = "0") int ano) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        int m = mes == 0 ? LocalDate.now().getMonthValue() : mes;
        int a = ano == 0 ? LocalDate.now().getYear() : ano;
        return ResponseEntity.ok(
                dashboardService.resumo(u.getFamilia().getId(), u.getId(), m, a));
    }
}
