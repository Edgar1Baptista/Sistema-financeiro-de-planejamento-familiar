package ao.ispma.sfpf.repository;

import ao.ispma.sfpf.entity.Orcamento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrcamentoRepository extends JpaRepository<Orcamento, Long> {
    List<Orcamento> findByFamiliaIdAndMesAndAno(Long familiaId, int mes, int ano);
    Optional<Orcamento> findByFamiliaIdAndCategoriaIdAndMesAndAno(
            Long familiaId, Long catId, int mes, int ano);
}
