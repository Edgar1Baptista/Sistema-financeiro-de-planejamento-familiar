package ao.ispma.sfpf.repository;

import ao.ispma.sfpf.entity.MetaPoupanca;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MetaPoupancaRepository extends JpaRepository<MetaPoupanca, Long> {
    List<MetaPoupanca> findByFamiliaId(Long familiaId);
}
