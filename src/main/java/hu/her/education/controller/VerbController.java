package hu.her.education.controller;

import hu.her.education.dto.incoming.CreateVerbCommand;
import hu.her.education.dto.outgoing.VerbDto;
import hu.her.education.service.VerbService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/verbs")
@CrossOrigin(origins = "http://localhost:4200")
public class VerbController {

    private final VerbService verbService;

    public VerbController(VerbService verbService) {
        this.verbService = verbService;
    }

    @GetMapping
    public List<VerbDto> getAllVerbs() {
        return verbService.findAll();
    }

    @PostMapping
    public void createVerb(@RequestBody CreateVerbCommand cmd) {
        verbService.create(cmd);
    }
    // Tömeges létrehozás végpontja
    @PostMapping("/bulk")
    public void createBulk(@RequestBody List<CreateVerbCommand> commands) {
        for (CreateVerbCommand cmd : commands) {
            verbService.create(cmd);
        }
    }

    @GetMapping("/random")
    public List<VerbDto> random10() {
        return verbService.getRandom10();
    }

    @GetMapping("/random-one")
    public VerbDto getRandomVerb() {
        return verbService.getRandom();
    }
}