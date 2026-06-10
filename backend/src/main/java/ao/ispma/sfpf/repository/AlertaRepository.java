package ao.ispma.sfpf.repository;

import ao.ispma.sfpf.entity.Alerta;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlertaRepository extends JpaRepository<Alerta, Long> {
    List<Alerta> findByUtilizadorIdOrderByDataEnvioDesc(Long utilizadorId);
    List<Alerta> findByUtilizadorIdAndLidoFalse(Long utilizadorId);
    long countByUtilizadorIdAndLidoFalse(Long utilizadorId);
}
