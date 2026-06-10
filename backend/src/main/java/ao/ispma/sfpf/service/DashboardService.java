package ao.ispma.sfpf.service;

import ao.ispma.sfpf.dto.DashboardDTO;
import ao.ispma.sfpf.entity.Transacao;
import ao.ispma.sfpf.repository.AlertaRepository;
import ao.ispma.sfpf.repository.MetaPoupancaRepository;
import ao.ispma.sfpf.repository.TransacaoRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class DashboardService {

    private final TransacaoRepository txRepo;
    private final MetaPoupancaRepository metaRepo;
    private final AlertaRepository alertaRepo;

    public DashboardService(TransacaoRepository txRepo,
                            MetaPoupancaRepository metaRepo,
                            AlertaRepository alertaRepo) {
        this.txRepo    = txRepo;
        this.metaRepo  = metaRepo;
        this.alertaRepo = alertaRepo;
    }

    public DashboardDTO.Response resumo(Long familiaId, Long utilizadorId,
                                        int mes, int ano) {
        BigDecimal receitas = txRepo.sumByFamiliaAndTipoAndMesAno(
                familiaId, Transacao.TipoTransacao.RECEITA, mes, ano);
        BigDecimal despesas = txRepo.sumByFamiliaAndTipoAndMesAno(
                familiaId, Transacao.TipoTransacao.DESPESA, mes, ano);
        receitas = receitas != null ? receitas : BigDecimal.ZERO;
        despesas = despesas != null ? despesas : BigDecimal.ZERO;

        long metas   = metaRepo.findByFamiliaId(familiaId).stream()
                .filter(m -> !m.estaCompleta()).count();
        long alertas = alertaRepo.countByUtilizadorIdAndLidoFalse(utilizadorId);

        return DashboardDTO.Response.builder()
                .totalReceitas(receitas)
                .totalDespesas(despesas)
                .saldo(receitas.subtract(despesas))
                .metasAtivas(metas)
                .alertasNaoLidos(alertas)
                .build();
    }
}
