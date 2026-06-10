package ao.ispma.sfpf.service;

import ao.ispma.sfpf.dto.ContaDTO;
import ao.ispma.sfpf.entity.Conta;
import ao.ispma.sfpf.entity.Utilizador;
import ao.ispma.sfpf.repository.ContaRepository;
import ao.ispma.sfpf.repository.UtilizadorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ContaService {

    private final ContaRepository contaRepo;
    private final UtilizadorRepository uRepo;

    public ContaService(ContaRepository contaRepo, UtilizadorRepository uRepo) {
        this.contaRepo = contaRepo;
        this.uRepo     = uRepo;
    }

    public List<ContaDTO.Response> listarPorFamilia(Long familiaId) {
        return contaRepo.findByUtilizadorFamiliaId(familiaId)
                .stream().map(ContaDTO.Response::from).collect(Collectors.toList());
    }

    @Transactional
    public ContaDTO.Response criar(ContaDTO.Request req, Long utilizadorId) {
        Utilizador u = uRepo.findById(utilizadorId).orElseThrow();
        Conta c      = contaRepo.save(Conta.builder()
                .nomeConta(req.getNomeConta())
                .tipo(req.getTipo())
                .saldoAtual(req.getSaldoInicial())
                .utilizador(u)
                .build());
        return ContaDTO.Response.from(c);
    }
}
