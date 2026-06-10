package ao.ispma.sfpf.service;

import ao.ispma.sfpf.dto.AlertaDTO;
import ao.ispma.sfpf.repository.AlertaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AlertaService {

    private final AlertaRepository alertaRepo;

    public AlertaService(AlertaRepository alertaRepo) {
        this.alertaRepo = alertaRepo;
    }

    public List<AlertaDTO.Response> listar(Long utilizadorId) {
        return alertaRepo.findByUtilizadorIdOrderByDataEnvioDesc(utilizadorId)
                .stream().map(AlertaDTO.Response::from).collect(Collectors.toList());
    }

    @Transactional
    public void marcarLido(Long id) {
        alertaRepo.findById(id).ifPresent(a -> {
            a.setLido(true);
            alertaRepo.save(a);
        });
    }

    @Transactional
    public void marcarTodosLidos(Long utilizadorId) {
        alertaRepo.findByUtilizadorIdAndLidoFalse(utilizadorId).forEach(a -> {
            a.setLido(true);
            alertaRepo.save(a);
        });
    }
}
