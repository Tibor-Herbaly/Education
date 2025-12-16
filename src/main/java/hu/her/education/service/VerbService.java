package hu.her.education.service;

import hu.her.education.domain.Verb;
import hu.her.education.dto.incoming.CreateVerbCommand;
import hu.her.education.dto.outgoing.VerbDto;
import hu.her.education.mapper.VerbMapper;
import hu.her.education.repository.VerbRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VerbService {

    private final VerbRepository verbRepository;
    private final VerbRepository repository;

    public VerbService(VerbRepository verbRepository, VerbRepository repository) {
        this.verbRepository = verbRepository;
        this.repository = repository;
    }

    public List<VerbDto> findAll() {
        return verbRepository.findAll()
                .stream()
                .map(VerbMapper::toDto)
                .toList();
    }

    public void create(CreateVerbCommand cmd) {

        Verb verb = new Verb();
        verb.setHu(cmd.hu);
        verb.setInfinitiv(cmd.infinitiv);
        verb.setPrasens(cmd.prasens);
        verb.setPrateritum(cmd.prateritum);
        verb.setPerfekt(cmd.perfekt);

        verbRepository.save(verb);
    }

    public List<VerbDto> getRandom10() {
        return verbRepository.findRandom10()
                .stream()
                .map(VerbMapper::toDto)
                .toList();
    }

    public VerbDto getRandom() {
        return VerbMapper.toDto(repository.findRandom());
    }

}