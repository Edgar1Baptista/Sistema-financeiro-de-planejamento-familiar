package ao.ispma.sfpf.service;

import ao.ispma.sfpf.dto.TransacaoDTO;
import ao.ispma.sfpf.entity.*;
import ao.ispma.sfpf.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TransacaoService {

    private final TransacaoRepository txRepo;
    private final CategoriaRepository catRepo;
    private final ContaRepository contaRepo;
    private final UtilizadorRepository uRepo;
    private final OrcamentoRepository orcRepo;
    private final AlertaRepository alertaRepo;

    public TransacaoService(TransacaoRepository txRepo,
                            CategoriaRepository catRepo,
                            ContaRepository contaRepo,
                            UtilizadorRepository uRepo,
                            OrcamentoRepository orcRepo,
                            AlertaRepository alertaRepo) {
        this.txRepo     = txRepo;
        this.catRepo    = catRepo;
        this.contaRepo  = contaRepo;
        this.uRepo      = uRepo;
        this.orcRepo    = orcRepo;
        this.alertaRepo = alertaRepo;
    }

    @Transactional
    public TransacaoDTO.Response criar(TransacaoDTO.Request req, Long utilizadorId) {
        Utilizador u  = uRepo.findById(utilizadorId).orElseThrow();
        Categoria cat = catRepo.findById(req.getIdCategoria()).orElseThrow();
        Conta conta   = contaRepo.findById(req.getIdConta()).orElseThrow();

        Transacao tx = txRepo.save(Transacao.builder()
                .descricao(req.getDescricao())
                .valor(req.getValor())
                .tipo(req.getTipo())
                .data(req.getData())
                .categoria(cat)
                .conta(conta)
                .utilizador(u)
                .build());

        // Actualiza saldo
        if (req.getTipo() == Transacao.TipoTransacao.RECEITA)
            conta.setSaldoAtual(conta.getSaldoAtual().add(req.getValor()));
        else
            conta.setSaldoAtual(conta.getSaldoAtual().subtract(req.getValor()));
        contaRepo.save(conta);

        // Verifica orçamento
        if (req.getTipo() == Transacao.TipoTransacao.DESPESA) {
            LocalDate d = req.getData();
            verificarOrcamento(cat.getId(), u.getFamilia().getId(),
                    d.getMonthValue(), d.getYear(), u);
        }
        return TransacaoDTO.Response.from(tx);
    }

    private void verificarOrcamento(Long catId, Long familiaId,
                                    int mes, int ano, Utilizador u) {
        orcRepo.findByFamiliaIdAndCategoriaIdAndMesAndAno(familiaId, catId, mes, ano)
                .ifPresent(orc -> {
                    BigDecimal gasto = txRepo.sumDespesasByCategoriaAndMesAno(
                            catId, mes, ano);
                    if (gasto == null) return;
                    double pct = gasto.doubleValue()
                            / orc.getValorLimite().doubleValue() * 100;
                    String catNome = orc.getCategoria().getNome();
                    if (pct >= 100) {
                        alertaRepo.save(Alerta.builder()
                                .mensagem(String.format(
                                        "Orçamento de %s excedido (%.0f%%). Gasto: %.0f AOA / Limite: %.0f AOA",
                                        catNome, pct,
                                        gasto.doubleValue(),
                                        orc.getValorLimite().doubleValue()))
                                .tipo(Alerta.TipoAlerta.ORCAMENTO_100)
                                .utilizador(u)
                                .build());
                    } else if (pct >= 80) {
                        alertaRepo.save(Alerta.builder()
                                .mensagem(String.format(
                                        "Orçamento de %s atingiu %.0f%%. Gasto: %.0f AOA / Limite: %.0f AOA",
                                        catNome, pct,
                                        gasto.doubleValue(),
                                        orc.getValorLimite().doubleValue()))
                                .tipo(Alerta.TipoAlerta.ORCAMENTO_80)
                                .utilizador(u)
                                .build());
                    }
                });
    }

    public List<TransacaoDTO.Response> listarPorFamilia(Long familiaId) {
        return txRepo.findByUtilizadorFamiliaIdOrderByDataDesc(familiaId)
                .stream().map(TransacaoDTO.Response::from).collect(Collectors.toList());
    }

    public List<TransacaoDTO.Response> listarPorMes(Long familiaId, int mes, int ano) {
        return txRepo.findByFamiliaAndMesAno(familiaId, mes, ano)
                .stream().map(TransacaoDTO.Response::from).collect(Collectors.toList());
    }

    @Transactional
    public void eliminar(Long id) { txRepo.deleteById(id); }
}
