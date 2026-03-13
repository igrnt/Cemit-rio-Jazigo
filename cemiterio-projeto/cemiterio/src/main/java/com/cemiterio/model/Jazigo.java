package com.cemiterio.model;

public class Jazigo {

    private Long id;
    private String setor;
    private String quadra;
    private boolean ocupado;
    private String tempoUso;
    private String familia;

    public Jazigo(Long id, String setor, String quadra, boolean ocupado, String tempoUso, String familia) {
        this.id = id;
        this.setor = setor;
        this.quadra = quadra;
        this.ocupado = ocupado;
        this.tempoUso = tempoUso;
        this.familia = familia;
    }

    public Long getId() { return id; }
    public String getSetor() { return setor; }
    public String getQuadra() { return quadra; }
    public boolean isOcupado() { return ocupado; }
    public String getTempoUso() { return tempoUso; }
    public String getFamilia() { return familia; }
}