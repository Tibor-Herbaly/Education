package hu.her.education.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "verbs")
public class Verb {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String hu;          // csinálni
    private String infinitiv;   // machen
    private String prasens;     // macht
    private String prateritum;  // machte
    private String perfekt;     // hat gemacht

    public Verb() {}

    public Verb(String hu, String infinitiv, String prasens,
                String prateritum, String perfekt) {
        this.hu = hu;
        this.infinitiv = infinitiv;
        this.prasens = prasens;
        this.prateritum = prateritum;
        this.perfekt = perfekt;
    }

    // GETTEREK / SETTEREK


    public Long getId() {
        return id;
    }

    public Verb setId(Long id) {
        this.id = id;
        return this;
    }

    public String getHu() {
        return hu;
    }

    public Verb setHu(String hu) {
        this.hu = hu;
        return this;
    }

    public String getInfinitiv() {
        return infinitiv;
    }

    public Verb setInfinitiv(String infinitiv) {
        this.infinitiv = infinitiv;
        return this;
    }

    public String getPrasens() {
        return prasens;
    }

    public Verb setPrasens(String prasens) {
        this.prasens = prasens;
        return this;
    }

    public String getPrateritum() {
        return prateritum;
    }

    public Verb setPrateritum(String prateritum) {
        this.prateritum = prateritum;
        return this;
    }

    public String getPerfekt() {
        return perfekt;
    }

    public Verb setPerfekt(String perfekt) {
        this.perfekt = perfekt;
        return this;
    }
}