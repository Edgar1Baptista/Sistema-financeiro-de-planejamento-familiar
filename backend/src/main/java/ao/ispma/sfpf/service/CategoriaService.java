package ao.ispma.sfpf.service;

import ao.ispma.sfpf.dto.CategoriaDTO;
import ao.ispma.sfpf.entity.Categoria;
import ao.ispma.sfpf.entity.Familia;
import ao.ispma.sfpf.repository.CategoriaRepository;
import ao.ispma.sfpf.repository.FamiliaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoriaService {

    private final CategoriaRepository catRepo;
    private final FamiliaRepository familiaRepo;

    public CategoriaService(CategoriaRepository catRepo, FamiliaRepository familiaRepo) {
        this.catRepo     = catRepo;
        this.familiaRepo = familiaRepo;
    }

    @Transactional
    public CategoriaDTO.Response criar(CategoriaDTO.Request req, Long familiaId) {
        Familia f   = familiaRepo.findById(familiaId).orElseThrow();
        Categoria c = catRepo.save(Categoria.builder()
                .nome(req.getNome())
                .tipo(req.getTipo())
                .icone(req.getIcone() != null ? req.getIcone() : "tag")
                .familia(f)
                .build());
        return CategoriaDTO.Response.from(c);
    }

    public List<CategoriaDTO.Response> listar(Long familiaId) {
        return catRepo.findByFamiliaId(familiaId).stream()
                .map(CategoriaDTO.Response::from).collect(Collectors.toList());
    }
}
