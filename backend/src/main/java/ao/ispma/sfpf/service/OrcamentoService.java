package ao.ispma.sfpf.service;

import ao.ispma.sfpf.dto.OrcamentoDTO;
import ao.ispma.sfpf.entity.*;
import ao.ispma.sfpf.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrcamentoService {

    private final OrcamentoRepository orcRepo;
    private final CategoriaRepository catRepo;
    private final FamiliaRepository familiaRepo;
    private final TransacaoRepository txRepo;

    public OrcamentoService(OrcamentoRepository orcRepo,
                            CategoriaRepository catRepo,
                            FamiliaRepository familiaRepo,
                            TransacaoRepository txRepo) {
        this.orcRepo    = orcRepo;
        this.catRepo    = catRepo;
        this.familiaRepo = familiaRepo;
        this.txRepo     = txRepo;
    }

    @Transactional
    public OrcamentoDTO.Response criar(OrcamentoDTO.Request req, Long familiaId) {
        Categoria cat   = catRepo.findById(req.getIdCategoria()).orElseThrow();
        Familia familia = familiaRepo.findById(familiaId).orElseThrow();
        Orcamento orc   = orcRepo.save(Orcamento.builder()
                .valorLimite(req.getValorLimite())
                .mes(req.getMes())
                .ano(req.getAno())
                .categoria(cat)
                .familia(familia)
                .build());
        BigDecimal gasto = txRepo.sumDespesasByCategoriaAndMesAno(
                cat.getId(), req.getMes(), req.getAno());
        return OrcamentoDTO.Response.from(orc, gasto);
    }

    public List<OrcamentoDTO.Response> listarPorMes(Long familiaId, int mes, int ano) {
        return orcRepo.findByFamiliaIdAndMesAndAno(familiaId, mes, ano).stream()
                .map(o -> {
                    BigDecimal g = txRepo.sumDespesasByCategoriaAndMesAno(
                            o.getCategoria().getId(), mes, ano);
                    return OrcamentoDTO.Response.from(o, g);
                }).collect(Collectors.toList());
    }

    @Transactional
    public OrcamentoDTO.Response atualizar(Long id, OrcamentoDTO.Request req) {
        Orcamento orc = orcRepo.findById(id).orElseThrow();
        orc.setValorLimite(req.getValorLimite());
        orcRepo.save(orc);
        BigDecimal g = txRepo.sumDespesasByCategoriaAndMesAno(
                orc.getCategoria().getId(), orc.getMes(), orc.getAno());
        return OrcamentoDTO.Response.from(orc, g);
    }

    @Transactional
    public void eliminar(Long id) { orcRepo.deleteById(id); }
}
