package ao.ispma.sfpf.service;

import ao.ispma.sfpf.dto.MetaDTO;
import ao.ispma.sfpf.entity.Familia;
import ao.ispma.sfpf.entity.MetaPoupanca;
import ao.ispma.sfpf.repository.FamiliaRepository;
import ao.ispma.sfpf.repository.MetaPoupancaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MetaService {

    private final MetaPoupancaRepository metaRepo;
    private final FamiliaRepository familiaRepo;

    public MetaService(MetaPoupancaRepository metaRepo, FamiliaRepository familiaRepo) {
        this.metaRepo    = metaRepo;
        this.familiaRepo = familiaRepo;
    }

    @Transactional
    public MetaDTO.Response criar(MetaDTO.Request req, Long familiaId) {
        Familia familia = familiaRepo.findById(familiaId).orElseThrow();
        MetaPoupanca m  = metaRepo.save(MetaPoupanca.builder()
                .descricao(req.getDescricao())
                .valorAlvo(req.getValorAlvo())
                .dataInicio(req.getDataInicio())
                .dataFim(req.getDataFim())
                .familia(familia)
                .build());
        return MetaDTO.Response.from(m);
    }

    public List<MetaDTO.Response> listar(Long familiaId) {
        return metaRepo.findByFamiliaId(familiaId).stream()
                .map(MetaDTO.Response::from).collect(Collectors.toList());
    }

    @Transactional
    public MetaDTO.Response adicionarValor(Long id, BigDecimal valor) {
        MetaPoupanca m = metaRepo.findById(id).orElseThrow();
        m.setValorAtual(m.getValorAtual().add(valor));
        return MetaDTO.Response.from(metaRepo.save(m));
    }

    @Transactional
    public void eliminar(Long id) { metaRepo.deleteById(id); }
}
