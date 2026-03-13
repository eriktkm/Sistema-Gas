package br.com.senai.gazis.model;

public class Gas {

    private Long id;
    private double peso;
    private String tipoGas;
    private double preco;

    public Gas() {
    }

    public Gas(Long id, double peso, String tipoGas, double preco) {
        this.id = id;
        this.peso = peso;
        this.tipoGas = tipoGas;
        this.preco = preco;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public double getPeso() {
        return peso;
    }

    public void setPeso(double peso) {
        this.peso = peso;
    }

    public String getTipoGas() {
        return tipoGas;
    }

    public void setTipoGas(String tipoGas) {
        this.tipoGas = tipoGas;
    }

    public double getPreco() {
        return preco;
    }

    public void setPreco(double preco) {
        this.preco = preco;
    }
}