package hu.her.education.dto.outgoing;

public class VerbDto {
    private Long id;
    private String hu;
    private String infinitiv;
    private String prasens;
    private String prateritum;
    private String perfekt;


    public VerbDto(Long id, String hu, String infinitiv,
                   String prasens, String prateritum, String perfekt) {
        this.id = id;
        this.hu = hu;
        this.infinitiv = infinitiv;
        this.prasens = prasens;
        this.prateritum = prateritum;
        this.perfekt = perfekt;
    }

// getters

    public Long getId() {
        return id;
    }

    public String getHu() {
        return hu;
    }

    public String getInfinitiv() {
        return infinitiv;
    }

    public String getPrasens() {
        return prasens;
    }

    public String getPrateritum() {
        return prateritum;
    }

    public String getPerfekt() {
        return perfekt;
    }
}