package hu.her.education.controller;

import hu.her.education.domain.GermanWord;
import hu.her.education.repository.GermanWordRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/words")
@CrossOrigin(origins = "http://localhost:4200")
public class GermanWordController {


    private final GermanWordRepository repo;


    public GermanWordController(GermanWordRepository repo) {
        this.repo = repo;
    }


    @GetMapping("/random")
    public List<GermanWord> getRandomWords(@RequestParam(defaultValue = "10") int limit) {
        return repo.findRandom(limit);
    }
}