package ao.ispma.sfpf.controller;

import ao.ispma.sfpf.dto.CategoriaDTO;
import ao.ispma.sfpf.entity.Utilizador;
import ao.ispma.sfpf.repository.UtilizadorRepository;
import ao.ispma.sfpf.service.CategoriaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categorias")
public class CategoriaController {

    private final CategoriaService catService;
    private final UtilizadorRepository uRepo;

    public CategoriaController(CategoriaService catService, UtilizadorRepository uRepo) {
        this.catService = catService;
        this.uRepo = uRepo;
    }

    @GetMapping
    public ResponseEntity<List<CategoriaDTO.Response>> listar(
            @AuthenticationPrincipal UserDetails ud) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        return ResponseEntity.ok(catService.listar(u.getFamilia().getId()));
    }

    @PostMapping
    public ResponseEntity<CategoriaDTO.Response> criar(
            @AuthenticationPrincipal UserDetails ud,
            @Valid @RequestBody CategoriaDTO.Request req) {
        Utilizador u = uRepo.findByEmail(ud.getUsername()).orElseThrow();
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(catService.criar(req, u.getFamilia().getId()));
    }
}
