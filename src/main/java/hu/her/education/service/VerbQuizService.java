package hu.her.education.service;

import hu.her.education.domain.Verb;
import hu.her.education.dto.outgoing.VerbDto;
import hu.her.education.mapper.VerbMapper;
import hu.her.education.repository.VerbRepository;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;

@Service
public class VerbQuizService {

    private final VerbRepository verbRepository;

    public VerbQuizService(VerbRepository verbRepository) {
        this.verbRepository = verbRepository;
    }

    public List<VerbDto> getRandomVerbs(int count) {
        List<Verb> verbs = verbRepository.findAll();
        Collections.shuffle(verbs);
        return verbs.stream()
                .limit(count)
                .map(VerbMapper::toDto)
                .toList();
    }
}