package ao.ispma.sfpf.repository;

import ao.ispma.sfpf.entity.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
    List<Categoria> findByFamiliaId(Long familiaId);
    List<Categoria> findByFamiliaIdAndTipo(Long familiaId, Categoria.TipoCategoria tipo);
}
