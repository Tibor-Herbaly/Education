package hu.her.education.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "german_word")
public class GermanWord {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    private String article;
    private String word;


// getters / setters kellenek

    public Long getId() {
        return id;
    }

    public GermanWord setId(Long id) {
        this.id = id;
        return this;
    }

    public String getArticle() {
        return article;
    }

    public GermanWord setArticle(String article) {
        this.article = article;
        return this;
    }

    public String getWord() {
        return word;
    }

    public GermanWord setWord(String word) {
        this.word = word;
        return this;
    }
}