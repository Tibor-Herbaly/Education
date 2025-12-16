package hu.her.education.mapper;

import hu.her.education.domain.Verb;
import hu.her.education.dto.outgoing.VerbDto;

public class VerbMapper {
    public static VerbDto toDto(Verb v) {
        return new VerbDto(
                v.getId(),
                v.getHu(),
                v.getInfinitiv(),
                v.getPrasens(),
                v.getPrateritum(),
                v.getPerfekt()
        );
    }
}