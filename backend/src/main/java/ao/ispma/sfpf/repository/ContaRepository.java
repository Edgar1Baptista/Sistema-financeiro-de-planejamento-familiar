package ao.ispma.sfpf.repository;

import ao.ispma.sfpf.entity.Conta;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ContaRepository extends JpaRepository<Conta, Long> {
    List<Conta> findByUtilizadorFamiliaId(Long familiaId);
    List<Conta> findByUtilizadorId(Long utilizadorId);
}
