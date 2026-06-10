package ao.ispma.sfpf.repository;

import ao.ispma.sfpf.entity.Transacao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface TransacaoRepository extends JpaRepository<Transacao, Long> {

    List<Transacao> findByUtilizadorFamiliaIdOrderByDataDesc(Long familiaId);

    @Query("""
        SELECT t FROM Transacao t
        WHERE t.utilizador.familia.id = :familiaId
          AND MONTH(t.data) = :mes AND YEAR(t.data) = :ano
        ORDER BY t.data DESC
        """)
    List<Transacao> findByFamiliaAndMesAno(
            @Param("familiaId") Long familiaId,
            @Param("mes") int mes,
            @Param("ano") int ano);

    @Query("""
        SELECT SUM(t.valor) FROM Transacao t
        WHERE t.categoria.id = :catId
          AND t.tipo = 'DESPESA'
          AND MONTH(t.data) = :mes AND YEAR(t.data) = :ano
        """)
    BigDecimal sumDespesasByCategoriaAndMesAno(
            @Param("catId") Long catId,
            @Param("mes") int mes,
            @Param("ano") int ano);

    @Query("""
        SELECT SUM(t.valor) FROM Transacao t
        WHERE t.utilizador.familia.id = :familiaId
          AND t.tipo = :tipo
          AND MONTH(t.data) = :mes AND YEAR(t.data) = :ano
        """)
    BigDecimal sumByFamiliaAndTipoAndMesAno(
            @Param("familiaId") Long familiaId,
            @Param("tipo") Transacao.TipoTransacao tipo,
            @Param("mes") int mes,
            @Param("ano") int ano);
}
